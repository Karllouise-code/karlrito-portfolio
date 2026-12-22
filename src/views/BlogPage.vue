<template>
  <div class="blog-page">
    <PageBar />
    <main class="wrap">
      <header class="blog-head" v-reveal>
        <div class="sh-row">
          <span class="sh-num mono">04</span>
          <span class="sh-rule" aria-hidden="true"></span>
          <span class="sh-kicker mono">Writing</span>
        </div>
        <h1 class="blog-title">One post a month, <em>roughly.</em></h1>
        <p class="blog-sub mono">
          Technical articles &amp; notes — RSS at
          <a :href="feedUrl" target="_blank" rel="noopener">{{ feedUrl }}</a>
          <button type="button" class="copy mono" @click="copyFeed">{{ copied ? 'Copied ✓' : 'Copy' }}</button>
        </p>
      </header>

      <p v-if="loading" class="mono status">Loading posts…</p>
      <p v-else-if="error" class="mono status">Could not load posts.</p>

      <div v-else class="posts">
        <RouterLink v-for="(p, i) in posts" :key="p.slug" class="post" :to="`/blog/${p.slug}`" v-reveal="i * 40">
          <span class="p-date mono">{{ formatDate(p.date) }}</span>
          <span class="p-main">
            <span class="p-title">{{ p.title }}</span>
            <span class="p-desc">{{ p.description }}</span>
          </span>
          <span class="p-meta mono">{{ p.category || 'Post' }} · {{ readingTime(p) }} min</span>
          <span class="p-arrow" aria-hidden="true">↗</span>
        </RouterLink>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import matter from 'gray-matter'
import PageBar from '@/components/PageBar.vue'

const posts = ref([])
const loading = ref(true)
const error = ref(null)
const copied = ref(false)
const feedUrl = `${window.location.origin}/feed.xml`

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

const formatDate = (d) => {
  const dt = new Date(d)
  if (Number.isNaN(dt.getTime())) return String(d)
  return `${String(dt.getUTCDate()).padStart(2, '0')} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`
}

const readingTime = (p) => {
  const words = (p.content || '').split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

const copyFeed = async () => {
  try {
    await navigator.clipboard.writeText(feedUrl)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    /* clipboard unavailable */
  }
}

onMounted(async () => {
  try {
    // Markdown pipeline: src/posts/*.md via import.meta.glob + gray-matter
    const modules = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default' })
    const list = await Promise.all(
      Object.entries(modules).map(async ([path, load]) => {
        const raw = await load()
        const { data, content } = matter(raw)
        const slug = data.slug || path.split('/').pop().replace(/\.md$/, '')
        return { ...data, content, slug, sortDate: new Date(data.date) }
      })
    )
    list.sort((a, b) => b.sortDate - a.sortDate)
    posts.value = list
  } catch (e) {
    console.error('Error loading blog posts:', e)
    error.value = e
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.blog-page {
  min-height: 100vh;
}

.wrap {
  max-width: 1060px;
  margin: 0 auto;
  padding: clamp(48px, 9vh, 100px) clamp(16px, 3vw, 40px) 90px;
}

.sh-row {
  display: flex;
  align-items: center;
  gap: 14px;
}
.sh-num {
  color: var(--rust);
  font-weight: 700;
}
.sh-rule {
  width: 56px;
  height: 1px;
  background: var(--hairline-strong);
}
.sh-kicker {
  color: var(--taupe);
}

.blog-title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(40px, 6vw, 72px);
  line-height: 1.02;
  margin: 20px 0 0;
}
.blog-title em {
  color: var(--rust);
}

.blog-sub {
  color: var(--taupe);
  margin: 18px 0 0;
}
.blog-sub a {
  color: var(--rust);
  text-decoration: none;
  border-bottom: 1px solid var(--rust);
}

.copy {
  margin-left: 10px;
  color: var(--ink);
  border: 1px solid var(--hairline-strong);
  padding: 3px 8px;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.copy:hover {
  color: var(--rust);
  border-color: var(--rust);
}

.status {
  color: var(--taupe);
  margin-top: 40px;
}

.posts {
  margin-top: clamp(28px, 5vh, 50px);
  border-bottom: 1px solid var(--hairline-strong);
}

.post {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr) 150px 30px;
  gap: 20px;
  align-items: baseline;
  padding: 22px 10px;
  border-top: 1px solid var(--hairline);
  text-decoration: none;
  transition: background-color 0.3s ease, transform 0.3s ease;
}
.post:hover {
  background: rgba(194, 65, 12, 0.06);
  transform: translateX(8px);
}

.p-date {
  color: var(--taupe);
}

.p-title {
  display: block;
  font-family: var(--font-serif);
  font-size: clamp(20px, 2.4vw, 28px);
  line-height: 1.15;
  transition: color 0.3s ease;
}
.post:hover .p-title {
  color: var(--rust);
}

.p-desc {
  display: block;
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--taupe);
  max-width: 62ch;
}

.p-meta {
  color: var(--taupe);
  text-align: right;
  font-size: 9px;
}

.p-arrow {
  color: var(--rust);
  text-align: right;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.post:hover .p-arrow {
  opacity: 1;
  transform: none;
}

@media (max-width: 760px) {
  .post {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    align-items: start;
  }
  .p-date,
  .p-meta {
    grid-column: auto;
    text-align: left;
  }
  .p-arrow {
    display: none;
  }
}
</style>
