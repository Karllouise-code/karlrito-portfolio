<template>
  <div class="page">
    <PageBar />
    <main class="wrap">
      <header v-reveal>
        <div class="sh-row">
          <span class="sh-num mono">✳</span>
          <span class="sh-rule"></span>
          <span class="sh-kicker mono">Toolbox</span>
        </div>
        <h1 class="title">All <em>skills.</em></h1>
        <p class="sub mono">Frontend · Backend &amp; database · Tools &amp; DevOps</p>
      </header>

      <div class="cols">
        <section v-for="(cat, i) in skillCategories" :key="cat.title" class="col" v-reveal="i * 80">
          <h2 class="col-title mono">{{ cat.title }}</h2>
          <ul>
            <li v-for="s in cat.skills" :key="s.name">
              <span class="chip mono">{{ s.name }}</span>
            </li>
          </ul>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import PageBar from '@/components/PageBar.vue'
import { skillCategories } from '@/data/skills.js'
</script>

<style scoped>
.page {
  min-height: 100vh;
}
.wrap {
  max-width: 1060px;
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

.cols {
  margin-top: clamp(30px, 5vh, 52px);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: clamp(24px, 3vw, 48px);
}

.col-title {
  color: var(--rust);
  border-bottom: 1px solid var(--hairline-strong);
  padding-bottom: 10px;
  margin: 0 0 16px;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  border: 1px solid var(--hairline-strong);
  padding: 7px 12px;
  font-size: 10px;
  color: var(--ink-soft);
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
  cursor: default;
}
.chip:hover {
  border-color: var(--rust);
  color: var(--rust);
  transform: translateY(-2px);
}
</style>
