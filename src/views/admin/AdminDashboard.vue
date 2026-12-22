<template>
  <div class="dash">
    <PageBar />
    <main class="wrap">
      <header class="head" v-reveal>
        <div>
          <p class="mono kicker">✳ Admin — blog management</p>
          <h1 class="title">Dashboard</h1>
        </div>
        <div class="head-actions">
          <RouterLink to="/admin/editor" class="btn mono">+ New post</RouterLink>
          <button type="button" class="btn ghost mono" @click="handleLogout">Log out</button>
        </div>
      </header>

      <div class="stats" v-reveal="80">
        <div class="stat">
          <span class="stat-value">{{ posts.length }}</span>
          <span class="stat-label mono">Published posts</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ drafts.length }}</span>
          <span class="stat-label mono">Local drafts</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ totalWords }}</span>
          <span class="stat-label mono">Words shipped</span>
        </div>
      </div>

      <section class="block" v-reveal="140">
        <h2 class="block-title mono">Published — src/posts/*.md</h2>
        <div class="table">
          <div class="t-row head mono">
            <span>Title</span><span>Date</span><span>Category</span><span></span>
          </div>
          <div class="t-row" v-for="p in posts" :key="p.slug">
            <span class="t-title">{{ p.title }}</span>
            <span class="mono t-dim">{{ formatDate(p.date) }}</span>
            <span class="mono t-dim">{{ p.category || '—' }}</span>
            <span class="t-actions mono">
              <RouterLink :to="`/blog/${p.slug}`">View ↗</RouterLink>
              <button type="button" @click="editPost(p.slug)">Edit</button>
            </span>
          </div>
          <p v-if="!posts.length" class="empty mono">No posts found.</p>
        </div>
      </section>

      <section class="block" v-reveal="200">
        <h2 class="block-title mono">Drafts — localStorage</h2>
        <div class="table">
          <div class="t-row" v-for="d in drafts" :key="d.slug">
            <span class="t-title">{{ d.title || '(untitled)' }} <em class="mono draft-tag">draft</em></span>
            <span class="mono t-dim">{{ formatDate(d.date) }}</span>
            <span class="mono t-dim">{{ d.category || '—' }}</span>
            <span class="t-actions mono">
              <button type="button" @click="resumeDraft(d.slug)">Resume</button>
              <button type="button" class="danger" @click="deleteDraft(d.slug)">Delete</button>
            </span>
          </div>
          <p v-if="!drafts.length" class="empty mono">No drafts. Clean desk.</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import matter from 'gray-matter'
import PageBar from '@/components/PageBar.vue'

const router = useRouter()
const posts = ref([])
const drafts = ref([])

const totalWords = computed(() =>
  posts.value.reduce((n, p) => n + String(p.content || '').split(/\s+/).filter(Boolean).length, 0)
)

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
const formatDate = (date) => {
  if (!date) return 'N/A'
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return String(date)
  return `${String(d.getUTCDate()).padStart(2, '0')} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

const editPost = (slug) => router.push(`/admin/editor/${slug}`)
const resumeDraft = (slug) => router.push(`/admin/editor/${slug}`)

const handleLogout = () => {
  sessionStorage.removeItem('admin_auth')
  router.push('/admin/login')
}

const deleteDraft = (slug) => {
  if (confirm(`Are you sure you want to delete the draft: ${slug}?`)) {
    localStorage.removeItem(`draft_${slug}`)
    loadDrafts()
  }
}

const loadDrafts = () => {
  const localDrafts = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.startsWith('draft_')) {
      try {
        localDrafts.push(JSON.parse(localStorage.getItem(key)))
      } catch (e) {
        console.error('Error parsing draft:', key, e)
      }
    }
  }
  drafts.value = localDrafts
}

onMounted(async () => {
  loadDrafts()

  try {
    const modules = import.meta.glob('../../posts/*.md', { query: '?raw', import: 'default' })
    const list = await Promise.all(
      Object.entries(modules).map(async ([path, load]) => {
        const raw = await load()
        const { data, content } = matter(raw)
        return { ...data, content, slug: data.slug || path.split('/').pop().replace(/\.md$/, ''), sortDate: new Date(data.date) }
      })
    )
    list.sort((a, b) => b.sortDate - a.sortDate)
    posts.value = list
  } catch (e) {
    console.error('Error loading blog posts for admin:', e)
  }
})
</script>

<style scoped>
.dash {
  min-height: 100vh;
}
.wrap {
  max-width: 1000px;
  margin: 0 auto;
  padding: clamp(40px, 8vh, 80px) clamp(16px, 3vw, 40px) 90px;
}
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}
.kicker {
  color: var(--rust);
  margin: 0 0 10px;
}
.title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(38px, 5.5vw, 60px);
  margin: 0;
}
.head-actions {
  display: flex;
  gap: 10px;
}
.btn {
  background: var(--ink);
  color: var(--paper);
  border: 1px solid var(--ink);
  padding: 11px 16px;
  text-decoration: none;
  transition: background 0.25s ease, border-color 0.25s ease;
}
.btn:hover {
  background: var(--rust);
  border-color: var(--rust);
}
.btn.ghost {
  background: transparent;
  color: var(--ink);
  border-color: var(--hairline-strong);
}
.btn.ghost:hover {
  color: var(--rust);
  border-color: var(--rust);
  background: transparent;
}

.stats {
  margin-top: 34px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1px;
  background: var(--hairline);
  border: 1px solid var(--hairline);
}
.stat {
  background: var(--paper);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.stat-value {
  font-family: var(--font-serif);
  font-size: 40px;
  line-height: 1;
  color: var(--rust);
  font-variant-numeric: tabular-nums;
}
.stat-label {
  color: var(--taupe);
}

.block {
  margin-top: 44px;
}
.block-title {
  color: var(--taupe);
  border-bottom: 1px solid var(--hairline-strong);
  padding-bottom: 10px;
  margin: 0 0 0;
}
.table {
  border-bottom: 1px solid var(--hairline-strong);
}
.t-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 120px 120px 150px;
  gap: 16px;
  align-items: center;
  padding: 14px 10px;
  border-top: 1px solid var(--hairline);
}
.t-row.head {
  color: var(--taupe);
  border-top: none;
  padding: 10px;
}
.t-title {
  font-family: var(--font-serif);
  font-size: 20px;
}
.draft-tag {
  color: var(--rust);
  font-size: 8px;
  border: 1px solid var(--rust);
  padding: 2px 6px;
  margin-left: 8px;
  vertical-align: middle;
}
.t-dim {
  color: var(--taupe);
  font-size: 9px;
}
.t-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}
.t-actions a,
.t-actions button {
  color: var(--rust);
  text-decoration: none;
  font-size: 9px;
}
.t-actions a:hover,
.t-actions button:hover {
  color: var(--ink);
}
.t-actions .danger {
  color: var(--taupe);
}
.t-actions .danger:hover {
  color: #b91c1c;
}
.empty {
  color: var(--taupe);
  padding: 18px 10px;
  margin: 0;
  border-top: 1px solid var(--hairline);
}

@media (max-width: 760px) {
  .t-row {
    grid-template-columns: minmax(0, 1fr) 110px;
  }
  .t-row .t-dim:nth-child(3) {
    display: none;
  }
}
</style>
