import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Composable counterpart of the `v-reveal` directive (src/lib/reveal.ts).
 * Returns a template ref to bind on an element plus an `isVisible` ref.
 * Respects `prefers-reduced-motion` by resolving to visible immediately.
 */
export function useReveal(options = {}) {
  const el = ref(null)
  const isVisible = ref(false)
  let io = null

  const reduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  onMounted(() => {
    if (reduced || !('IntersectionObserver' in window)) {
      isVisible.value = true
      if (el.value) el.value.classList.add('is-visible')
      return
    }
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isVisible.value = true
            el.value?.classList.add('is-visible')
            io?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px', ...options }
    )
    if (el.value) {
      el.value.classList.add('reveal')
      io.observe(el.value)
    }
  })

  onBeforeUnmount(() => io?.disconnect())

  return { el, isVisible }
}

export default useReveal
