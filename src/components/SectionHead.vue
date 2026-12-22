<template>
  <header class="section-head" :class="{ dark }" v-reveal>
    <div class="sh-row">
      <span class="sh-num mono">{{ num }}</span>
      <span class="sh-rule" aria-hidden="true"></span>
      <span class="sh-kicker mono">{{ kicker }}</span>
      <span v-if="note" class="sh-note mono">{{ note }}</span>
    </div>
    <h2 class="sh-title"><slot /></h2>
  </header>
</template>

<script setup>
defineProps({
  num: { type: String, required: true },
  kicker: { type: String, required: true },
  note: { type: String, default: '' },
  dark: { type: Boolean, default: false },
})
</script>

<style scoped>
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

.dark .sh-rule {
  background: var(--hairline-dark-strong);
}

.sh-kicker {
  color: var(--taupe);
}

.dark .sh-kicker {
  color: var(--taupe-bright);
}

.sh-note {
  margin-left: auto;
  color: var(--taupe);
  text-align: right;
}

.dark .sh-note {
  color: var(--taupe-bright);
}

.sh-title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(38px, 5.4vw, 74px);
  line-height: 1.02;
  letter-spacing: -0.01em;
  margin: 20px 0 0;
  max-width: 22ch;
}

.sh-title :deep(em) {
  font-style: italic;
  color: var(--rust);
}

.dark .sh-title {
  color: var(--paper);
}

@media (max-width: 700px) {
  .sh-note {
    display: none;
  }
}
</style>
