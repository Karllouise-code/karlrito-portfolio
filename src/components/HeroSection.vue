<template>
  <section id="top" class="hero" data-spy="00" data-label="Masthead">
    <div class="hero-grid">
      <div class="hero-left">
        <p class="hero-kicker mono" v-reveal>Portfolio — Vol. 04 · Full-stack web developer</p>
        <h1 class="hero-name" v-reveal="90">
          <span class="line-caps">Karl Louise</span>
          <span class="line-rito"><em>rito<i class="dot">.</i></em></span>
        </h1>
        <p class="hero-blurb" v-reveal="180">{{ HERO_BLURB }}</p>
        <div class="hero-actions" v-reveal="260">
          <a href="#work" class="btn-solid mono">Selected Work ↓</a>
          <button type="button" class="btn-ghost mono" @click="copyEmail">
            {{ copied ? 'Copied ✓' : EMAIL }}
          </button>
        </div>
      </div>
      <div class="hero-right" v-reveal="220">
        <dl class="spec-table">
          <div class="spec-row" v-for="[k, v] in SPECS" :key="k">
            <dt class="mono">{{ k }}</dt>
            <dd>{{ v }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <div class="ticker" aria-hidden="true">
      <div class="ticker-track">
        <span v-for="(t, i) in tickerItems" :key="i" class="mono">{{ t }}<i>✳</i></span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { EMAIL, HERO_BLURB, SPECS, TICKER } from '@/data/site'

const copied = ref(false)
let copyTimer = null

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = EMAIL
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copied.value = false), 2000)
}

const tickerItems = computed(() => [...TICKER, ...TICKER])
</script>

<style scoped>
.hero {
  position: relative;
  min-height: calc(100vh - var(--topbar-h));
  display: flex;
  flex-direction: column;
  padding: clamp(40px, 7vh, 84px) clamp(20px, 4vw, 56px) 0;
}

.hero-grid {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(240px, 1fr);
  gap: clamp(28px, 4vw, 64px);
  align-items: start;
}

.hero-kicker {
  color: var(--taupe);
  margin: 0 0 18px;
}
.hero-kicker::before {
  content: '✳ ';
  color: var(--rust);
}

.hero-name {
  margin: 0;
  font-weight: 400;
}

.line-caps {
  display: block;
  font-family: var(--font-grotesk);
  font-weight: 900;
  text-transform: uppercase;
  font-size: clamp(54px, 9.6vw, 148px);
  line-height: 0.88;
  letter-spacing: -0.025em;
  color: var(--ink);
}

.line-rito {
  display: block;
  margin-left: clamp(48px, 13vw, 210px);
  margin-top: -0.06em;
  font-family: var(--font-serif);
  font-size: clamp(76px, 12.5vw, 196px);
  line-height: 0.95;
}

.line-rito em {
  font-style: italic;
  color: var(--ink);
}

.dot {
  font-style: normal;
  color: var(--rust);
}

.hero-blurb {
  max-width: 54ch;
  margin: 30px 0 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--ink-soft);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.btn-solid {
  display: inline-block;
  background: var(--ink);
  color: var(--paper);
  border: 1px solid var(--ink);
  padding: 13px 20px;
  text-decoration: none;
  transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.btn-solid:hover {
  background: var(--rust);
  border-color: var(--rust);
  transform: translateY(-2px);
}

.btn-ghost {
  display: inline-block;
  border: 1px solid var(--hairline-strong);
  color: var(--ink);
  padding: 13px 20px;
  transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
}
.btn-ghost:hover {
  border-color: var(--rust);
  color: var(--rust);
  transform: translateY(-2px);
}

.spec-table {
  margin: 6px 0 0;
  border-top: 1px solid var(--hairline-strong);
}

.spec-row {
  display: grid;
  grid-template-columns: 118px 1fr;
  gap: 16px;
  padding: 11px 0;
  border-bottom: 1px solid var(--hairline);
}

.spec-row dt {
  color: var(--taupe);
  padding-top: 2px;
}

.spec-row dd {
  margin: 0;
  font-weight: 700;
  font-size: 11.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: right;
  color: var(--ink);
}

.ticker {
  margin-top: clamp(36px, 6vh, 64px);
  border-top: 1px solid var(--hairline-strong);
  border-bottom: 1px solid var(--hairline-strong);
  padding: 12px 0;
  overflow: hidden;
  white-space: nowrap;
}

.ticker-track span {
  color: var(--taupe);
  padding: 0 0 0 26px;
}

.ticker-track span i {
  font-style: normal;
  color: var(--rust);
  padding-left: 26px;
}

@media (max-width: 960px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
  .spec-row dd {
    text-align: left;
  }
}
</style>
