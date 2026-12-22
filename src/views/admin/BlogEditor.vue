<template>
  <div class="editor">
    <PageBar />

    <div v-if="hasUnsavedSession && !isEditing" class="restore mono">
      <span>Unsaved session found.</span>
      <span class="restore-actions">
        <button type="button" @click="restoreLastSession">Restore</button>
        <button type="button" @click="dismissSession">Dismiss</button>
      </span>
    </div>

    <div v-if="loadedDraft && isEditing" class="restore mono">
      <span>Local draft loaded.</span>
      <span class="restore-actions">
        <button v-if="hasPublishedSource" type="button" @click="resetToPublished">Reset to published</button>
      </span>
    </div>

    <header class="ed-head">
      <RouterLink to="/admin" class="mono back">← Dashboard</RouterLink>
      <h1 class="ed-title">{{ isEditing ? 'Edit post' : 'New post' }}</h1>
      <div class="ed-actions mono">
        <button type="button" class="act" @click="saveDraft">Save draft</button>
        <button type="button" class="act" @click="exportMarkdown">Export .md ↓</button>
        <button type="button" class="act primary" :disabled="publishing" @click="publishToGithub">
          {{ publishing ? 'Publishing…' : 'Publish to GitHub ↑' }}
        </button>
      </div>
    </header>

    <div class="ed-grid">
      <form class="ed-form" @submit.prevent>
        <label class="mono">Title<input v-model="form.title" class="input" placeholder="Post title" @input="updateSlug" /></label>
        <div class="ed-2col">
          <label class="mono">Slug<input v-model="form.slug" class="input" placeholder="post-slug" :disabled="isEditing" /></label>
          <label class="mono">Date<input v-model="form.date" type="date" class="input" /></label>
        </div>
        <div class="ed-2col">
          <label class="mono">Author<input v-model="form.author" class="input" /></label>
          <label class="mono">Category<input v-model="form.category" class="input" placeholder="Vue.js" /></label>
        </div>
        <label class="mono">Description<textarea v-model="form.description" class="input area" rows="3" placeholder="One-line summary…"></textarea></label>
        <label class="mono grow">Markdown<textarea v-model="form.content" class="input area mono-area" rows="18" placeholder="Write in markdown…"></textarea></label>
      </form>

      <div class="ed-preview">
        <p class="mono preview-label">Preview</p>
        <div class="preview-body" v-html="previewHtml"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import matter from 'gray-matter'
import { marked } from 'marked'
import PageBar from '@/components/PageBar.vue'

const route = useRoute()
const router = useRouter()

const isEditing = ref(false)
const hasUnsavedSession = ref(false)
const publishing = ref(false)
const loadedDraft = ref(false)
const hasPublishedSource = ref(false)

const form = ref({
  title: '',
  slug: '',
  date: new Date().toISOString().split('T')[0],
  author: 'Karl Rito',
  description: '',
  category: '',
  content: '',
})

const previewHtml = computed(() => marked.parse(form.value.content || '*No content yet.*'))

const updateSlug = () => {
  if (!isEditing.value) {
    form.value.slug = form.value.title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
  }
}

const restoreLastSession = () => {
  const lastSession = localStorage.getItem('editor_current_draft')
  if (lastSession) {
    form.value = JSON.parse(lastSession)
    hasUnsavedSession.value = false
  }
}

const dismissSession = () => {
  localStorage.removeItem('editor_current_draft')
  hasUnsavedSession.value = false
}

const saveDraft = () => {
  form.value.lastSaved = new Date().toISOString()
  localStorage.setItem(`draft_${form.value.slug || 'new'}`, JSON.stringify(form.value))
  localStorage.setItem('editor_current_draft', JSON.stringify(form.value))
  loadedDraft.value = true
  alert('Draft saved to local storage! You can access it from the Admin Dashboard.')
}

const exportMarkdown = () => {
  const frontmatter = {
    title: form.value.title,
    date: form.value.date,
    author: form.value.author,
    slug: form.value.slug,
    description: form.value.description,
    category: form.value.category,
  }
  const mdContent = matter.stringify(form.value.content, frontmatter)
  const blob = new Blob([mdContent], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${form.value.slug || 'post'}.md`
  a.click()
  URL.revokeObjectURL(url)
}

const publishToGithub = async () => {
  if (!form.value.title || !form.value.slug || !form.value.content) {
    alert('Please fill in the title, slug, and content before publishing.')
    return
  }

  const owner = import.meta.env.VITE_GITHUB_OWNER
  const repo = import.meta.env.VITE_GITHUB_REPO

  if (!owner || !repo) {
    alert('GitHub repo not configured. Set VITE_GITHUB_OWNER and VITE_GITHUB_REPO in your .env file.')
    return
  }

  let token = localStorage.getItem('github_token')
  if (!token) {
    token = prompt('Enter your GitHub personal access token (requires repo scope):')
    if (!token) return
    localStorage.setItem('github_token', token)
  }

  publishing.value = true

  try {
    const frontmatter = {
      title: form.value.title,
      date: form.value.date,
      author: form.value.author,
      slug: form.value.slug,
      description: form.value.description,
      category: form.value.category,
    }
    const mdContent = matter.stringify(form.value.content, frontmatter)
    const content = btoa(unescape(encodeURIComponent(mdContent)))

    const filePath = `src/posts/${form.value.slug}.md`
    const apiBase = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`

    let sha = null
    try {
      const check = await fetch(apiBase, { headers: { Authorization: `token ${token}` } })
      if (check.ok) sha = (await check.json()).sha
    } catch {
      /* new file */
    }

    const body = {
      message: sha ? `Update post: ${form.value.title}` : `New post: ${form.value.title}`,
      content,
      ...(sha ? { sha } : {}),
    }

    const res = await fetch(apiBase, {
      method: 'PUT',
      headers: {
        Authorization: `token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (res.ok) {
      const result = await res.json()
      const postUrl = `${import.meta.env.VITE_SITE_URL || ''}/blog/${form.value.slug}`
      alert(`Published! Netlify will auto-deploy shortly.\n\nView at: ${postUrl}\n\nCommit: ${result.commit?.sha?.slice(0, 7) || ''}`)
      localStorage.removeItem('editor_current_draft')
      hasUnsavedSession.value = false
    } else {
      const err = await res.json()
      alert(`GitHub error: ${err.message}`)
    }
  } catch (err) {
    alert(`Network error: ${err.message}`)
  } finally {
    publishing.value = false
  }
}

const loadPublishedPost = async (slug) => {
  const modules = import.meta.glob('../../posts/*.md', { query: '?raw', import: 'default' })
  const load = modules[`../../posts/${slug}.md`]
  if (!load) return false
  const raw = await load()
  const { data, content } = matter(raw)
  form.value = { ...data, content }
  hasPublishedSource.value = true
  return true
}

const resetToPublished = async () => {
  const slug = route.params.slug
  if (!slug) return
  if (!confirm('Discard this local draft and reload the published post?')) return
  localStorage.removeItem(`draft_${slug}`)
  localStorage.removeItem('editor_current_draft')
  loadedDraft.value = false
  await loadPublishedPost(slug)
}

onMounted(async () => {
  const slug = route.params.slug

  if (!slug) {
    const lastSession = localStorage.getItem('editor_current_draft')
    if (lastSession) {
      const parsed = JSON.parse(lastSession)
      if (parsed.title || parsed.content) hasUnsavedSession.value = true
    }
  }

  if (slug) {
    isEditing.value = true
    try {
      // Prefer a local draft (resume edits), otherwise load the published post.
      const draft = localStorage.getItem(`draft_${slug}`)
      if (draft) {
        form.value = JSON.parse(draft)
        loadedDraft.value = true
        const modules = import.meta.glob('../../posts/*.md', { query: '?raw', import: 'default' })
        hasPublishedSource.value = !!modules[`../../posts/${slug}.md`]
      } else {
        await loadPublishedPost(slug)
      }
    } catch (e) {
      const draft = localStorage.getItem(`draft_${slug}`)
      if (draft) {
        form.value = JSON.parse(draft)
        loadedDraft.value = true
      }
    }
  }
})

// Auto-save the working session to localStorage on change
watch(
  form,
  (newVal) => {
    if (newVal.title || newVal.content) {
      localStorage.setItem('editor_current_draft', JSON.stringify(newVal))
    }
  },
  { deep: true }
)
</script>

<style scoped>
.editor {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.restore {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  background: var(--rust);
  color: var(--paper);
  padding: 10px clamp(16px, 3vw, 40px);
}
.restore-actions {
  display: flex;
  gap: 14px;
}
.restore button {
  color: var(--paper);
  text-decoration: underline;
}

.ed-head {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  padding: 16px clamp(16px, 3vw, 40px);
  border-bottom: 1px solid var(--hairline);
}
.back {
  color: var(--taupe);
  text-decoration: none;
}
.back:hover {
  color: var(--rust);
}
.ed-title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 28px;
  margin: 0;
}
.ed-actions {
  margin-left: auto;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.act {
  border: 1px solid var(--hairline-strong);
  padding: 9px 14px;
  font-size: 9px;
  color: var(--ink);
  transition: border-color 0.2s ease, color 0.2s ease;
}
.act:hover:not(:disabled) {
  border-color: var(--rust);
  color: var(--rust);
}
.act.primary {
  background: var(--ink);
  color: var(--paper);
  border-color: var(--ink);
}
.act.primary:hover:not(:disabled) {
  background: var(--rust);
  border-color: var(--rust);
  color: var(--paper);
}
.act:disabled {
  opacity: 0.6;
  cursor: wait;
}

.ed-grid {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: 0;
}

.ed-form {
  padding: 24px clamp(16px, 3vw, 40px);
  border-right: 1px solid var(--hairline);
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow-y: auto;
  max-height: calc(100vh - var(--topbar-h) - 70px);
}

.ed-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: var(--taupe);
}
.ed-form label.grow {
  flex: 1;
}
.ed-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.input {
  font-family: var(--font-grotesk);
  font-size: 14px;
  padding: 10px 12px;
  border: 1px solid var(--hairline-strong);
  background: var(--paper);
  color: var(--ink);
  outline: none;
  transition: border-color 0.2s ease;
}
.input:focus {
  border-color: var(--rust);
}
.input:disabled {
  opacity: 0.6;
}
.area {
  resize: vertical;
  line-height: 1.6;
}
.mono-area {
  font-family: var(--font-mono);
  font-size: 12.5px;
}

.ed-preview {
  padding: 24px clamp(16px, 3vw, 40px);
  overflow-y: auto;
  max-height: calc(100vh - var(--topbar-h) - 70px);
  background: var(--paper-2);
}
.preview-label {
  color: var(--rust);
  margin: 0 0 14px;
}
.preview-body {
  font-size: 15px;
  line-height: 1.8;
  color: var(--ink-soft);
}
.preview-body :deep(h1),
.preview-body :deep(h2),
.preview-body :deep(h3) {
  font-family: var(--font-serif);
  font-weight: 400;
  color: var(--ink);
}
.preview-body :deep(pre) {
  background: var(--ink);
  color: var(--paper);
  padding: 14px 16px;
  overflow-x: auto;
  font-size: 12.5px;
}
.preview-body :deep(code) {
  font-family: var(--font-mono);
}
.preview-body :deep(a) {
  color: var(--rust);
}
.preview-body :deep(blockquote) {
  border-left: 2px solid var(--rust);
  padding-left: 14px;
  font-style: italic;
}

@media (max-width: 900px) {
  .ed-grid {
    grid-template-columns: 1fr;
  }
  .ed-form {
    border-right: none;
    border-bottom: 1px solid var(--hairline);
    max-height: none;
  }
  .ed-preview {
    max-height: none;
  }
}
</style>
