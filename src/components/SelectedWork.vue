<template>
  <section id="work" class="work" data-spy="01" data-label="Selected Work">
    <div class="work-inner">
      <SectionHead num="01" kicker="Selected Work" note="06 projects — shipped &amp; still running" dark>
        Things in production, <em>somewhere out there.</em>
      </SectionHead>

      <div class="rows">
        <a
          v-for="(w, i) in works"
          :key="w.num"
          class="row"
          :href="w.link"
          target="_blank"
          rel="noopener noreferrer"
          v-reveal="i * 50"
        >
          <span class="row-num mono">{{ w.num }}</span>
          <span class="row-main">
            <span class="row-title">{{ w.title }}</span>
            <span class="row-blurb">{{ w.blurb }}</span>
          </span>
          <span class="row-meta mono">{{ w.stack }}</span>
          <span class="row-meta mono">{{ w.org }}</span>
          <span class="row-meta mono row-year">{{ w.year }}</span>
          <span class="row-link mono">{{ w.linkLabel }} <i>↗</i></span>
        </a>
      </div>

      <p class="also mono" v-reveal>Also built — {{ alsoBuilt.join(' · ') }}</p>
    </div>
    <div class="grain grain--dark" aria-hidden="true"></div>
  </section>
</template>

<script setup>
import SectionHead from './SectionHead.vue'
import { works, alsoBuilt } from '@/data/works'
</script>

<style scoped>
.work {
  position: relative;
  margin-top: clamp(48px, 9vh, 110px);
  background: var(--ink);
  color: var(--paper);
  overflow: hidden;
}

.work-inner {
  position: relative;
  z-index: 1;
  padding: clamp(52px, 9vh, 104px) clamp(20px, 4vw, 56px);
}

.rows {
  margin-top: clamp(30px, 5vh, 54px);
  border-bottom: 1px solid var(--hairline-dark);
}

.row {
  display: grid;
  grid-template-columns: 44px minmax(0, 1.7fr) 175px 150px 86px minmax(150px, 215px);
  gap: 20px;
  align-items: start;
  padding: 24px 12px;
  border-top: 1px solid var(--hairline-dark);
  text-decoration: none;
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.35s ease,
    border-color 0.35s ease;
}

.row:hover {
  transform: translateX(14px);
  background: rgba(194, 65, 12, 0.13);
  border-top-color: var(--rust);
}

.row-num {
  color: var(--taupe-bright);
  padding-top: 8px;
  transition: color 0.3s ease;
}
.row:hover .row-num {
  color: var(--rust-bright);
}

.row-title {
  display: block;
  font-family: var(--font-serif);
  font-size: clamp(22px, 2.3vw, 30px);
  line-height: 1.1;
  color: var(--paper);
  transition: color 0.3s ease;
}
.row:hover .row-title {
  color: var(--rust-bright);
}

.row-blurb {
  display: block;
  margin-top: 8px;
  font-size: 12.5px;
  line-height: 1.6;
  color: #9b9484;
  max-width: 56ch;
}

.row-meta {
  color: #9b9484;
  font-size: 9px;
  padding-top: 8px;
}

.row-year {
  color: var(--paper);
}

.row-link {
  color: var(--paper);
  text-align: right;
  padding-top: 8px;
  transition: color 0.3s ease;
}
.row-link i {
  font-style: normal;
  color: var(--rust-bright);
}
.row:hover .row-link {
  color: var(--rust-bright);
}

.also {
  margin: 28px 0 0;
  color: var(--taupe-bright);
}

@media (max-width: 1080px) {
  .row {
    grid-template-columns: 40px minmax(0, 1fr);
    gap: 6px 16px;
  }
  .row-meta,
  .row-link {
    grid-column: 2;
    padding-top: 0;
    text-align: left;
  }
  .row:hover {
    transform: translateX(8px);
  }
}
</style>
