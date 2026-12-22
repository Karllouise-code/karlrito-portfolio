import type { Directive, DirectiveBinding } from 'vue'

/**
 * Shared reveal-on-scroll machinery.
 *
 * `v-reveal` directive — observes the element with an IntersectionObserver and
 * adds `.is-visible` when it enters the viewport. Pass a delay in ms as the
 * binding value: `v-reveal="120"`.
 *
 * `prefers-reduced-motion` is respected: when the user prefers reduced motion
 * (or IntersectionObserver is unavailable) the element is shown immediately
 * with no transition.
 */

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const vReveal: Directive<HTMLElement, number | string | undefined> = {
  mounted(el: HTMLElement, binding: DirectiveBinding<number | string | undefined>) {
    el.classList.add('reveal')
    if (binding.value !== undefined && binding.value !== null && binding.value !== '') {
      el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    }

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            io.unobserve(el)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(el)
  },
  unmounted(el: HTMLElement) {
    el.classList.remove('reveal', 'is-visible')
  },
}

export default vReveal
