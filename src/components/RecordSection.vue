<template>
  <section id="record" class="record" data-spy="03" data-label="Record">
    <div class="record-inner">
      <SectionHead num="03" kicker="Record" :note="`${record.length} entries · updated Dec 2026`">
        Where the <em>hours went.</em>
      </SectionHead>

      <div class="table">
        <div class="t-row" v-for="(r, i) in record" :key="r.period + r.role" v-reveal="i * 40">
          <span class="t-period mono">{{ r.period }}</span>
          <span class="t-role-wrap">
            <span class="t-role">{{ r.role }}</span>
            <span class="t-org mono">{{ r.org }}</span>
          </span>
          <span class="t-blurb">{{ r.blurb }}</span>
          <span class="t-tags mono">{{ r.tags.join(' · ') }}</span>
        </div>
      </div>

      <p class="record-foot mono" v-reveal>
        Full résumé — <RouterLink to="/resume">view the PDF ↗</RouterLink>
      </p>
    </div>
  </section>
</template>

<script setup>
import SectionHead from './SectionHead.vue'
import { record } from '@/data/record'
</script>

<style scoped>
.record {
  padding: clamp(56px, 10vh, 120px) clamp(20px, 4vw, 56px);
  border-top: 1px solid var(--hairline);
}

.table {
  margin-top: clamp(30px, 5vh, 54px);
  border-bottom: 1px solid var(--hairline-strong);
}

.t-row {
  display: grid;
  grid-template-columns: 150px minmax(0, 1.1fr) minmax(0, 1.5fr) minmax(140px, 0.9fr);
  gap: 22px;
  align-items: start;
  padding: 22px 10px;
  border-top: 1px solid var(--hairline);
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.t-row:hover {
  background: rgba(194, 65, 12, 0.06);
  transform: translateX(8px);
}

.t-period {
  color: var(--rust);
  padding-top: 6px;
}

.t-role {
  display: block;
  font-family: var(--font-serif);
  font-size: clamp(20px, 2vw, 26px);
  line-height: 1.15;
}

.t-org {
  display: block;
  color: var(--taupe);
  margin-top: 5px;
  font-size: 9px;
}

.t-blurb {
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--ink-soft);
  padding-top: 4px;
}

.t-tags {
  color: var(--taupe);
  font-size: 9px;
  text-align: right;
  padding-top: 8px;
}

.record-foot {
  margin: 26px 0 0;
  color: var(--taupe);
}
.record-foot a {
  color: var(--rust);
  text-decoration: none;
  border-bottom: 1px solid var(--rust);
}
.record-foot a:hover {
  color: var(--ink);
  border-color: var(--ink);
}

@media (max-width: 1000px) {
  .t-row {
    grid-template-columns: 110px minmax(0, 1fr);
    gap: 8px 16px;
  }
  .t-blurb,
  .t-tags {
    grid-column: 2;
    text-align: left;
    padding-top: 0;
  }
}
</style>
