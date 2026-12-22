<template>
  <div class="chrome">
    <header class="topbar">
      <a class="brand mono" href="#top"><span class="brand-mark">✳</span> Karl Louise Rito</a>
      <nav class="topnav mono" aria-label="Sections">
        <a
          v-for="item in NAV"
          :key="item.num"
          :href="item.href"
          :class="{ active: current === item.num }"
        >
          <span class="nav-num">{{ item.num }}</span>
          <span class="nav-label">{{ item.label }}</span>
        </a>
      </nav>
      <div class="topmeta mono">{{ clock }} · Biñan, PH — UTC+8</div>
    </header>

    <aside class="rail" aria-hidden="true">
      <div class="rail-top mono">Masthead</div>
      <div class="rail-mid">
        <Transition name="numfade" mode="out-in">
          <div :key="current" class="rail-current">
            <span class="rail-num">{{ current }}</span>
            <span class="rail-label mono">{{ currentLabel }}</span>
          </div>
        </Transition>
      </div>
      <div class="rail-bottom">
        <span class="rail-vert mono">Karl Louise Rito — Portfolio © 2026 · UTC+8 · Biñan</span>
        <span class="rail-scroll mono">
          <span class="rail-scroll-label">Scroll</span>
          <b class="rail-scroll-pct">{{ scrollPct }}%</b>
        </span>
      </div>
    </aside>

    <main class="page">
      <slot />
    </main>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { NAV } from '@/data/site'

const current = ref('00')
const currentLabel = ref('Masthead')
const scrollPct = ref(0)
const clock = ref('--:--:--')

let spy = null
let clockTimer = null

const onScroll = () => {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  scrollPct.value = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0
}

const tickClock = () => {
  try {
    clock.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    clock.value = new Date().toLocaleTimeString('en-GB')
  }
}

onMounted(() => {
  tickClock()
  clockTimer = setInterval(tickClock, 1000)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  const sections = document.querySelectorAll('[data-spy]')
  spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          current.value = entry.target.dataset.spy || '00'
          currentLabel.value = entry.target.dataset.label || 'Masthead'
        }
      }
    },
    { rootMargin: '-40% 0px -55% 0px' }
  )
  sections.forEach((s) => spy.observe(s))
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  clearInterval(clockTimer)
  spy?.disconnect()
})
</script>

<style scoped>
.topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--topbar-h);
  z-index: 120;
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 0 18px 0 calc(var(--rail-w) + 16px);
  border-bottom: 1px solid var(--hairline);
  background: rgba(242, 239, 231, 0.88);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.brand {
  text-decoration: none;
  color: var(--ink);
  white-space: nowrap;
}
.brand-mark {
  color: var(--rust);
}

.topnav {
  flex: 1;
  display: flex;
  justify-content: center;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}
.topnav::-webkit-scrollbar {
  display: none;
}
.topnav a {
  text-decoration: none;
  color: var(--taupe);
  padding: 5px 9px;
  white-space: nowrap;
  transition: color 0.25s ease;
}
.topnav a .nav-num {
  color: var(--rust);
  margin-right: 5px;
}
.topnav a:hover {
  color: var(--ink);
}
.topnav a.active {
  color: var(--rust);
}

.topmeta {
  color: var(--taupe);
  white-space: nowrap;
}

.rail {
  position: fixed;
  left: 0;
  top: var(--topbar-h);
  bottom: 0;
  width: var(--rail-w);
  z-index: 110;
  border-right: 1px solid var(--hairline);
  background: var(--paper);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
}

.rail-top {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  color: var(--taupe);
}

.rail-mid {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
}

.rail-current {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.rail-num {
  font-family: var(--font-grotesk);
  font-weight: 900;
  font-size: 22px;
  letter-spacing: -0.02em;
  color: var(--rust);
  font-variant-numeric: tabular-nums;
}

.rail-label {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  color: var(--taupe);
  max-height: 180px;
  overflow: hidden;
}

.rail-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.rail-vert {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  color: var(--taupe);
  font-size: 8.5px;
  max-height: 220px;
  overflow: hidden;
}

.rail-scroll {
  color: var(--taupe);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  width: 100%;
  text-align: center;
  line-height: 1.2;
}
.rail-scroll-label,
.rail-scroll-pct {
  display: block;
  width: 100%;
  text-align: center;
}
.rail-scroll b,
.rail-scroll-pct {
  color: var(--rust);
  font-weight: 700;
}

.page {
  margin-left: var(--rail-w);
  padding-top: var(--topbar-h);
}

.numfade-enter-active,
.numfade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}
.numfade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.numfade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 960px) {
  .rail {
    display: none;
  }
  .page {
    margin-left: 0;
  }
  .topbar {
    padding: 0 14px;
    gap: 12px;
  }
  .topmeta {
    display: none;
  }
  .topnav {
    justify-content: flex-end;
  }
  .nav-label {
    display: none;
  }
  .topnav a .nav-num {
    margin-right: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .numfade-enter-active,
  .numfade-leave-active {
    transition: none;
  }
}
</style>
