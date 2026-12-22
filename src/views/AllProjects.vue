<template>
  <div class="page">
    <PageBar />
    <main class="wrap">
      <header v-reveal>
        <div class="sh-row">
          <span class="sh-num mono">01</span>
          <span class="sh-rule"></span>
          <span class="sh-kicker mono">Selected Work — full index</span>
        </div>
        <h1 class="title">All <em>projects.</em></h1>
        <p class="sub mono">{{ projects.length }} entries · company &amp; personal</p>
      </header>

      <div class="grid">
        <a
          v-for="(p, i) in projects"
          :key="p.slug"
          class="card"
          :href="p.link"
          target="_blank"
          rel="noopener noreferrer"
          v-reveal="(i % 3) * 60"
        >
          <div class="card-top mono">
            <span :class="['badge', p.type]">{{ p.type }}</span>
            <span v-if="p.featured" class="featured">Featured</span>
          </div>
          <h2 class="card-title">{{ p.title }}</h2>
          <p class="card-desc">{{ p.description }}</p>
          <div class="card-foot">
            <span class="tags mono">{{ p.tags.join(' · ') }}</span>
            <span class="slug mono">{{ p.slug }} ↗</span>
          </div>
        </a>
      </div>
    </main>
  </div>
</template>

<script setup>
import PageBar from '@/components/PageBar.vue'
import { projects } from '@/data/projects.js'
</script>

<style scoped>
.page {
  min-height: 100vh;
}
.wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(48px, 9vh, 96px) clamp(16px, 3vw, 40px) 90px;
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
.title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(40px, 6vw, 72px);
  margin: 20px 0 0;
  line-height: 1.02;
}
.title em {
  color: var(--rust);
}
.sub {
  color: var(--taupe);
  margin: 14px 0 0;
}

.grid {
  margin-top: clamp(30px, 5vh, 52px);
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 1px;
  background: var(--hairline);
  border: 1px solid var(--hairline);
}

.card {
  background: var(--paper);
  padding: 24px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 240px;
  transition: background-color 0.3s ease;
}
.card:hover {
  background: var(--paper-2);
}
.card:hover .card-title {
  color: var(--rust);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.badge {
  border: 1px solid var(--hairline-strong);
  padding: 3px 8px;
  color: var(--taupe);
  font-size: 9px;
}
.badge.company {
  color: var(--rust);
  border-color: var(--rust);
}
.featured {
  color: var(--rust);
  font-size: 9px;
}

.card-title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 26px;
  line-height: 1.1;
  margin: 0;
  transition: color 0.3s ease;
}

.card-desc {
  font-size: 13px;
  line-height: 1.65;
  color: var(--taupe);
  margin: 0;
  flex: 1;
}

.card-foot {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 10px;
  border-top: 1px solid var(--hairline);
  padding-top: 12px;
}
.tags {
  color: var(--taupe);
  font-size: 9px;
}
.slug {
  color: var(--ink);
  font-size: 9px;
  white-space: nowrap;
}
.card:hover .slug {
  color: var(--rust);
}
</style>
