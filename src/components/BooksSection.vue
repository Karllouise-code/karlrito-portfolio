<template>
  <section id="books" class="books" data-spy="05" data-label="Books">
    <div class="books-inner">
      <SectionHead num="05" kicker="Books" :note="`${sorted.length} on the shelf · Goodreads ↗`">
        The reading <em>shelf.</em>
      </SectionHead>

      <div class="table">
        <a
          v-for="(b, i) in sorted"
          :key="b.title"
          class="b-row"
          :href="b.link"
          target="_blank"
          rel="noopener noreferrer"
          :title="b.note || b.title"
          v-reveal="i * 35"
        >
          <span class="b-num mono">{{ pad(i + 1) }}</span>
          <span class="b-main">
            <span class="b-title">{{ b.title }}</span>
            <span class="b-author mono">{{ b.author }}</span>
          </span>
          <span class="b-status mono" :class="b.status">{{ b.status === 'reading' ? 'Reading' : 'Finished' }}</span>
          <span class="b-rating" :aria-label="`${b.rating} out of 5 stars`">
            <i v-for="n in 5" :key="n" :class="n <= b.rating ? 'on' : 'off'">★</i>
          </span>
          <span class="b-date mono">{{ formatFinished(b.finishedDate) }}</span>
        </a>
      </div>

      <p class="books-foot mono" v-reveal>
        Full shelf — <a :href="goodreadsProfileUrl" target="_blank" rel="noopener">goodreads ↗</a>
      </p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import SectionHead from './SectionHead.vue'
import { books, sortBooks, goodreadsProfileUrl } from '@/data/books.js'

const sorted = computed(() => sortBooks(books))

const pad = (n) => String(n).padStart(2, '0')

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

const formatFinished = (d) => {
  if (!d) return '—'
  if (d.length === 10) {
    const [y, m, day] = d.split('-')
    return `${day} ${MONTHS[Number(m) - 1]} ${y}`
  }
  if (d.length === 7) {
    const [y, m] = d.split('-')
    return `${MONTHS[Number(m) - 1]} ${y}`
  }
  return d
}
</script>

<style scoped>
.books {
  padding: clamp(56px, 10vh, 120px) clamp(20px, 4vw, 56px);
  border-top: 1px solid var(--hairline);
}

.table {
  margin-top: clamp(30px, 5vh, 54px);
  border-bottom: 1px solid var(--hairline-strong);
}

.b-row {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 110px 110px 110px;
  gap: 20px;
  align-items: center;
  padding: 14px 10px;
  border-top: 1px solid var(--hairline);
  text-decoration: none;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.b-row:hover {
  background: rgba(194, 65, 12, 0.06);
  transform: translateX(8px);
}

.b-num {
  color: var(--taupe);
}

.b-title {
  display: block;
  font-family: var(--font-serif);
  font-size: clamp(17px, 1.7vw, 22px);
  line-height: 1.15;
  transition: color 0.3s ease;
}
.b-row:hover .b-title {
  color: var(--rust);
}

.b-author {
  display: block;
  color: var(--taupe);
  font-size: 9px;
  margin-top: 4px;
}

.b-status {
  font-size: 9px;
  padding: 4px 8px;
  border: 1px solid var(--hairline-strong);
  text-align: center;
  color: var(--taupe);
}
.b-status.reading {
  color: var(--rust);
  border-color: var(--rust);
}

.b-rating {
  font-size: 12px;
  letter-spacing: 2px;
}
.b-rating .on {
  color: var(--rust);
  font-style: normal;
}
.b-rating .off {
  color: var(--hairline-strong);
  font-style: normal;
}

.b-date {
  color: var(--taupe);
  text-align: right;
  font-size: 9px;
}

.books-foot {
  margin: 26px 0 0;
  color: var(--taupe);
}
.books-foot a {
  color: var(--rust);
  text-decoration: none;
  border-bottom: 1px solid var(--rust);
}
.books-foot a:hover {
  color: var(--ink);
  border-color: var(--ink);
}

@media (max-width: 860px) {
  .b-row {
    grid-template-columns: 36px minmax(0, 1fr) 90px;
    gap: 8px 14px;
  }
  .b-status,
  .b-date {
    display: none;
  }
}
</style>
