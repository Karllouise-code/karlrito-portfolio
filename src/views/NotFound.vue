<template>
  <div class="nf">
    <PageBar />
    <main class="wrap">
      <p class="mono kicker" v-reveal>Error 404 — off the page</p>
      <h1 class="title" v-reveal="80">This page <em>wandered off.</em></h1>
      <p class="mono" v-reveal="160">
        <RouterLink to="/">← Back to the masthead</RouterLink>
      </p>
    </main>
  </div>
</template>

<script setup>
import PageBar from '@/components/PageBar.vue'
</script>

<style scoped>
.nf {
  min-height: 100vh;
}
.wrap {
  max-width: 900px;
  margin: 0 auto;
  padding: clamp(64px, 14vh, 140px) clamp(16px, 3vw, 40px);
}
.kicker {
  color: var(--rust);
  margin: 0 0 16px;
}
.title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(44px, 7vw, 84px);
  line-height: 1.02;
  margin: 0 0 24px;
}
.title em {
  color: var(--rust);
}
.wrap .mono a {
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid var(--rust);
}
.wrap .mono a:hover {
  color: var(--rust);
}
</style>
