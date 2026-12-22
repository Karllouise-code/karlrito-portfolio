<template>
  <section id="writing" class="writing" data-spy="04" data-label="Writing">
    <div class="writing-inner">
      <SectionHead num="04" kicker="Writing" note="One post a month, roughly">
        One post a month, <em>roughly.</em>
      </SectionHead>

      <div class="table">
        <RouterLink
          v-for="(p, i) in posts"
          :key="p.slug"
          class="w-row"
          :to="`/blog/${p.slug}`"
          v-reveal="i * 40"
        >
          <span class="w-date mono">{{ formatDate(p.date) }}</span>
          <span class="w-title">{{ p.title }}</span>
          <span class="w-cat mono">{{ p.category || '—' }}</span>
          <span class="w-arrow" aria-hidden="true">↗</span>
        </RouterLink>
      </div>

      <p class="writing-foot mono" v-reveal>
        RSS — <a :href="feedUrl" target="_blank" rel="noopener">/feed.xml ↗</a> ·
        <RouterLink to="/blog">all posts ↗</RouterLink>
      </p>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import matter from 'gray-matter'
import SectionHead from './SectionHead.vue'

const posts = ref([])
const feedUrl = `${window.location.origin}/feed.xml`

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

const formatDate = (d) => {
  const dt = new Date(d)
  if (Number.isNaN(dt.getTime())) return String(d)
  return `${String(dt.getUTCDate()).padStart(2, '0')} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`
}

onMounted(async () => {
  // Same markdown pipeline as the rest of the repo:
  // src/posts/*.md via import.meta.glob + gray-matter
  const modules = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default' })
  const list = await Promise.all(
    Object.entries(modules).map(async ([path, load]) => {
      const raw = await load()
      const { data } = matter(raw)
      const slug = data.slug || path.split('/').pop().replace(/\.md$/, '')
      return { ...data, slug, sortDate: new Date(data.date) }
    })
  )
  list.sort((a, b) => b.sortDate - a.sortDate)
  posts.value = list
})
</script>

<style scoped>
.writing {
  padding: clamp(56px, 10vh, 120px) clamp(20px, 4vw, 56px);
  border-top: 1px solid var(--hairline);
}

.table {
  margin-top: clamp(30px, 5vh, 54px);
  border-bottom: 1px solid var(--hairline-strong);
}

.w-row {
  display: grid;
  grid-template-columns: 130px minmax(0, 1fr) 130px 30px;
  gap: 20px;
  align-items: baseline;
  padding: 18px 10px;
  border-top: 1px solid var(--hairline);
  text-decoration: none;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.w-row:hover {
  background: rgba(194, 65, 12, 0.06);
  transform: translateX(8px);
}

.w-date {
  color: var(--taupe);
}

.w-title {
  font-family: var(--font-serif);
  font-size: clamp(19px, 2vw, 26px);
  line-height: 1.2;
  transition: color 0.3s ease;
}
.w-row:hover .w-title {
  color: var(--rust);
}

.w-cat {
  color: var(--taupe);
  text-align: right;
  font-size: 9px;
}

.w-arrow {
  color: var(--rust);
  text-align: right;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.w-row:hover .w-arrow {
  opacity: 1;
  transform: none;
}

.writing-foot {
  margin: 26px 0 0;
  color: var(--taupe);
}
.writing-foot a {
  color: var(--rust);
  text-decoration: none;
  border-bottom: 1px solid var(--rust);
}
.writing-foot a:hover {
  color: var(--ink);
  border-color: var(--ink);
}

@media (max-width: 760px) {
  .w-row {
    grid-template-columns: 96px minmax(0, 1fr) 24px;
  }
  .w-cat {
    display: none;
  }
}
</style>
