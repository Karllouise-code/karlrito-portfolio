<template>
  <section id="contact" class="contact" data-spy="06" data-label="Contact">
    <div class="contact-inner">
      <SectionHead num="06" kicker="Contact" note="Open for freelance &amp; collabs">
        Have something to build? <em>Let's talk.</em>
      </SectionHead>

      <div class="contact-grid">
        <div class="contact-left" v-reveal>
          <p class="contact-label mono">Write to me</p>
          <button type="button" class="email-btn" @click="copyEmail" :aria-live="'polite'">
            <span class="email-text" :class="{ copied }">{{ copied ? 'Copied ✓' : EMAIL }}</span>
            <span class="email-hint mono">{{ copied ? 'In your clipboard' : 'Click to copy' }}</span>
          </button>
          <p class="contact-note">
            For project inquiries, collaborations, or just to say hi — I read everything myself.
          </p>
        </div>

        <dl class="contact-meta" v-reveal="120">
          <div class="c-row">
            <dt class="mono">Replies</dt>
            <dd>Within 24h, usually faster</dd>
          </div>
          <div class="c-row">
            <dt class="mono">Based</dt>
            <dd>Biñan, Laguna, PH · UTC+8</dd>
          </div>
          <div class="c-row">
            <dt class="mono">Status</dt>
            <dd>Open for freelance &amp; collabs</dd>
          </div>
          <div class="c-row">
            <dt class="mono">Elsewhere</dt>
            <dd class="socials">
              <a v-for="s in SOCIALS" :key="s.label" :href="s.href" target="_blank" rel="noopener">{{ s.label }} ↗</a>
            </dd>
          </div>
        </dl>
      </div>

      <footer class="colophon mono" v-reveal>
        <span>Set in Instrument Serif &amp; Archivo · Built with Vue 3 + Vite</span>
        <span>No trackers · No cookies · © 2026 Karl Louise Rito</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import SectionHead from './SectionHead.vue'
import { EMAIL, SOCIALS } from '@/data/site'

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
</script>

<style scoped>
.contact {
  padding: clamp(56px, 10vh, 120px) clamp(20px, 4vw, 56px) 0;
  border-top: 1px solid var(--hairline);
}

.contact-grid {
  margin-top: clamp(30px, 5vh, 54px);
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(260px, 1fr);
  gap: clamp(28px, 4vw, 64px);
  align-items: start;
}

.contact-label {
  color: var(--taupe);
  margin: 0 0 14px;
}

.email-btn {
  display: block;
  text-align: left;
  border-bottom: 2px solid var(--ink);
  padding-bottom: 10px;
  transition: border-color 0.25s ease;
}
.email-btn:hover {
  border-color: var(--rust);
}

.email-text {
  display: block;
  font-family: var(--font-mono);
  font-weight: 600;
  font-size: clamp(19px, 3vw, 34px);
  letter-spacing: -0.01em;
  word-break: break-all;
  transition: color 0.25s ease;
}
.email-btn:hover .email-text {
  color: var(--rust);
}
.email-text.copied {
  color: var(--rust);
}

.email-hint {
  display: block;
  color: var(--taupe);
  margin-top: 8px;
}

.contact-note {
  margin: 22px 0 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--taupe);
  max-width: 44ch;
}

.contact-meta {
  margin: 0;
  border-top: 1px solid var(--hairline-strong);
}

.c-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--hairline);
}

.c-row dt {
  color: var(--taupe);
  padding-top: 2px;
}

.c-row dd {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.socials {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
}
.socials a {
  text-decoration: none;
  color: var(--rust);
  border-bottom: 1px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.socials a:hover {
  color: var(--ink);
  border-color: var(--ink);
}

.colophon {
  margin-top: clamp(48px, 8vh, 90px);
  border-top: 1px solid var(--hairline-strong);
  padding: 18px 0 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px 28px;
  justify-content: space-between;
  color: var(--taupe);
}
.colophon a {
  color: var(--rust);
  text-decoration: none;
}
.colophon a:hover {
  color: var(--ink);
}

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
