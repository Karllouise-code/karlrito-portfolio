<template>
  <div class="app-shell">
    <div class="grain" aria-hidden="true"></div>
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </div>
</template>

<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const updateMeta = (to) => {
  const meta = to.meta || {}
  const title = meta.title || 'Karl Louise Rito — Full-Stack Web Developer'
  const description =
    meta.description ||
    'Portfolio of Karl Louise Rito, a full-stack web developer specializing in Vue, Laravel, and modern web technologies.'
  const url = `https://karllouiserito.netlify.app${to.fullPath}`
  const image = meta.image || 'https://karllouiserito.netlify.app/og-default.png'

  document.title = title

  const setMeta = (attr, key, content) => {
    let el = document.querySelector(`meta[${attr}="${key}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, key)
      document.head.appendChild(el)
    }
    el.setAttribute('content', content)
  }

  setMeta('name', 'description', description)
  setMeta('name', 'keywords', meta.keywords || 'Karl Rito, web developer, portfolio, Vue, Laravel, full-stack')
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', image)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  setMeta('name', 'twitter:image', image)
}

watch(() => route.fullPath, () => updateMeta(route), { immediate: true })
</script>

<style>
.app-shell {
  min-height: 100vh;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
