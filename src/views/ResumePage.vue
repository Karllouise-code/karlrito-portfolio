<template>
  <div class="resume-page">
    <PageBar />
    <main class="wrap">
      <header class="resume-head" v-reveal>
        <div>
          <p class="mono kicker">Karl Louise Rito — Full-stack Web Developer</p>
          <h1 class="title">Professional <em>Résumé</em></h1>
        </div>
        <div class="actions">
          <a class="btn mono" :href="pdfUrl" download="KarlLouiseRito_Resume.pdf">Download PDF ↓</a>
          <a class="btn ghost mono" :href="pdfUrl" target="_blank" rel="noopener">Open in new tab ↗</a>
        </div>
      </header>

      <div class="viewer" v-reveal="100">
        <div v-if="pdfError" class="fallback">
          <p class="mono">Unable to load the PDF preview.</p>
          <a class="btn mono" :href="pdfUrl" target="_blank" rel="noopener">Open the PDF ↗</a>
        </div>
        <div v-else-if="isLoading" class="loading">
          <span class="spinner" aria-hidden="true"></span>
          <p class="mono">Loading PDF…</p>
        </div>
        <VuePdfEmbed
          v-show="!isLoading && !pdfError"
          :source="pdfUrl"
          @loaded="onPdfLoaded"
          @loading-failed="onPdfError"
          class="pdf"
        />
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import VuePdfEmbed from 'vue-pdf-embed'
import PageBar from '@/components/PageBar.vue'

const pdfUrl = '/Karl_Louise_Rito_Resume.pdf'
const pdfError = ref(false)
const isLoading = ref(true)

const onPdfLoaded = () => {
  isLoading.value = false
  pdfError.value = false
}
const onPdfError = () => {
  isLoading.value = false
  pdfError.value = true
}

onMounted(() => {
  // Safety net: if the embed never fires loaded/failed, show the fallback link
  setTimeout(() => {
    if (isLoading.value) {
      isLoading.value = false
      pdfError.value = true
    }
  }, 20000)
})
</script>

<style scoped>
.resume-page {
  min-height: 100vh;
}

.wrap {
  max-width: 980px;
  margin: 0 auto;
  padding: clamp(48px, 9vh, 96px) clamp(16px, 3vw, 40px) 90px;
}

.resume-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.kicker {
  color: var(--taupe);
  margin: 0 0 10px;
}

.title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(38px, 5.5vw, 64px);
  margin: 0;
  line-height: 1;
}
.title em {
  color: var(--rust);
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn {
  display: inline-block;
  background: var(--ink);
  color: var(--paper);
  border: 1px solid var(--ink);
  padding: 12px 18px;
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

.viewer {
  border: 1px solid var(--hairline-strong);
  background: var(--paper-2);
  padding: clamp(14px, 3vw, 36px);
  min-height: 70vh;
  display: flex;
  flex-direction: column;
}

.pdf {
  width: 100%;
  box-shadow: 0 18px 44px rgba(20, 18, 14, 0.18);
}

.loading,
.fallback {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: var(--taupe);
}

.spinner {
  width: 34px;
  height: 34px;
  border: 3px solid var(--hairline);
  border-top-color: var(--rust);
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation: none;
  }
}
</style>
