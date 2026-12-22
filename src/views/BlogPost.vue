<template>
  <div class="post-page">
    <PageBar />
    <main class="wrap">
      <p v-if="loading" class="mono status">Loading post…</p>

      <div v-else-if="notFound" class="notfound">
        <h1 class="nf-title">Post not found</h1>
        <p class="mono"><RouterLink to="/blog">← Back to all posts</RouterLink></p>
      </div>

      <article v-else class="post">
        <header class="post-head" v-reveal>
          <p class="mono post-meta">
            <RouterLink to="/blog" class="back">← Writing</RouterLink>
            <span class="sep">·</span>
            <span>{{ formatDate(post.date) }}</span>
            <span v-if="post.category" class="sep">·</span>
            <span v-if="post.category" class="cat">{{ post.category }}</span>
            <span v-if="views !== null" class="sep">·</span>
            <span v-if="views !== null">{{ views }} views</span>
          </p>
          <h1 class="post-title">{{ post.title }}</h1>
          <p v-if="post.description" class="post-desc">{{ post.description }}</p>
          <p class="mono post-author">By {{ post.author || 'Karl Rito' }}</p>
        </header>

        <div class="post-body" v-html="html"></div>

        <footer class="post-foot">
          <RouterLink v-if="prev" :to="`/blog/${prev.slug}`" class="pn mono">← {{ prev.title }}</RouterLink>
          <span v-else></span>
          <RouterLink v-if="next" :to="`/blog/${next.slug}`" class="pn mono">{{ next.title }} →</RouterLink>
        </footer>
      </article>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import matter from 'gray-matter'
import { marked } from 'marked'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'
import PageBar from '@/components/PageBar.vue'

const route = useRoute()

const post = ref(null)
const html = ref('')
const all = ref([])
const loading = ref(true)
const notFound = ref(false)
const views = ref(null)

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
const formatDate = (d) => {
  const dt = new Date(d)
  if (Number.isNaN(dt.getTime())) return String(d)
  return `${String(dt.getUTCDate()).padStart(2, '0')} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`
}

const sorted = computed(() => [...all.value].sort((a, b) => new Date(b.date) - new Date(a.date)))
const idx = computed(() => sorted.value.findIndex((p) => p.slug === route.params.slug))
const prev = computed(() => (idx.value > 0 ? sorted.value[idx.value - 1] : null))
const next = computed(() => (idx.value >= 0 && idx.value < sorted.value.length - 1 ? sorted.value[idx.value + 1] : null))

onMounted(async () => {
  const slug = route.params.slug
  try {
    const modules = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default' })
    const entries = await Promise.all(
      Object.entries(modules).map(async ([path, load]) => {
        const raw = await load()
        const { data, content } = matter(raw)
        return {
          ...data,
          content,
          slug: data.slug || path.split('/').pop().replace(/\.md$/, ''),
        }
      })
    )
    all.value = entries

    const found = entries.find((p) => p.slug === slug)
    if (!found) {
      notFound.value = true
      return
    }
    post.value = found

    const renderer = new marked.Renderer()
    renderer.code = ({ text, lang }) => {
      const language = lang && hljs.getLanguage(lang) ? lang : null
      const highlighted = language
        ? hljs.highlight(text, { language }).value
        : hljs.highlightAuto(text).value
      const langClass = language ? ` language-${language}` : ''
      return `<pre class="hljs"><code class="hljs${langClass}">${highlighted}</code></pre>`
    }
    marked.use({ renderer, gfm: true, breaks: false })
    html.value = marked.parse(found.content || '')

    // View counter via Netlify function (graceful fallback in plain `vite dev`)
    try {
      const res = await fetch('/.netlify/functions/views', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      })
      if (res.ok) {
        const d = await res.json()
        views.value = d.views
      }
    } catch {
      /* function not available locally — skip */
    }
    if (views.value === null) {
      try {
        const res = await fetch(`/.netlify/functions/views?slug=${encodeURIComponent(slug)}`)
        if (res.ok) {
          const d = await res.json()
          views.value = d.views
        }
      } catch {
        /* ignore */
      }
    }
  } catch (e) {
    console.error('Error loading post:', e)
    notFound.value = true
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.post-page {
  min-height: 100vh;
}

.wrap {
  max-width: 780px;
  margin: 0 auto;
  padding: clamp(48px, 9vh, 96px) clamp(16px, 3vw, 40px) 90px;
}

.status {
  color: var(--taupe);
}

.notfound .nf-title {
  font-family: var(--font-serif);
  font-size: clamp(36px, 6vw, 60px);
  font-weight: 400;
  margin: 0 0 14px;
}
.notfound a {
  color: var(--rust);
  text-decoration: none;
}

.post-meta {
  color: var(--taupe);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 22px;
}
.post-meta .back {
  color: var(--rust);
  text-decoration: none;
}
.post-meta .back:hover {
  color: var(--ink);
}
.post-meta .cat {
  color: var(--rust);
}
.sep {
  opacity: 0.5;
}

.post-title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(34px, 5.4vw, 58px);
  line-height: 1.05;
  margin: 0;
  letter-spacing: -0.01em;
}

.post-desc {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(17px, 2vw, 21px);
  line-height: 1.5;
  color: var(--taupe);
  margin: 18px 0 0;
}

.post-author {
  color: var(--taupe);
  margin: 16px 0 0;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--hairline-strong);
}

.post-body {
  padding-top: 30px;
  font-size: 15.5px;
  line-height: 1.85;
  color: var(--ink-soft);
}

.post-body :deep(h1),
.post-body :deep(h2),
.post-body :deep(h3),
.post-body :deep(h4) {
  font-family: var(--font-serif);
  font-weight: 400;
  color: var(--ink);
  margin: 1.6em 0 0.6em;
  line-height: 1.2;
}
.post-body :deep(h1) { font-size: 2em; }
.post-body :deep(h2) { font-size: 1.6em; border-bottom: 1px solid var(--hairline); padding-bottom: 0.3em; }
.post-body :deep(h3) { font-size: 1.3em; }
.post-body :deep(p) { margin: 0 0 1.2em; }
.post-body :deep(a) { color: var(--rust); }
.post-body :deep(ul),
.post-body :deep(ol) { margin: 0 0 1.2em; padding-left: 1.4em; }
.post-body :deep(li) { margin-bottom: 0.4em; }
.post-body :deep(blockquote) {
  margin: 1.6em 0;
  padding: 4px 0 4px 18px;
  border-left: 2px solid var(--rust);
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1.15em;
  color: var(--ink);
}
.post-body :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.85em;
  background: var(--paper-3);
  padding: 2px 6px;
  border-radius: 3px;
}
.post-body :deep(pre) {
  margin: 1.4em 0;
  padding: 16px 18px;
  overflow-x: auto;
  border-radius: 6px;
  border: 1px solid var(--hairline);
}
.post-body :deep(pre code) {
  background: transparent;
  padding: 0;
  font-size: 13px;
  line-height: 1.7;
}
.post-body :deep(img) {
  max-width: 100%;
  border: 1px solid var(--hairline);
  margin: 1.4em 0;
}
.post-body :deep(hr) {
  border: none;
  border-top: 1px solid var(--hairline-strong);
  margin: 2.2em 0;
}
.post-body :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1.4em 0;
  font-size: 14px;
}
.post-body :deep(th),
.post-body :deep(td) {
  border: 1px solid var(--hairline);
  padding: 8px 12px;
  text-align: left;
}
.post-body :deep(th) {
  background: var(--paper-2);
  font-family: var(--font-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.post-foot {
  margin-top: 56px;
  padding-top: 22px;
  border-top: 1px solid var(--hairline-strong);
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.pn {
  color: var(--rust);
  text-decoration: none;
  max-width: 46ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pn:hover {
  color: var(--ink);
}
</style>
