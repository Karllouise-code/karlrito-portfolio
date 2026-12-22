<template>
  <section id="practice" class="practice" data-spy="02" data-label="Practice">
    <div class="practice-inner">
      <SectionHead num="02" kicker="Practice" note="The method, such as it is">
        Consistency beats <em>intensity.</em>
      </SectionHead>

      <div class="practice-grid">
        <figure class="plate" v-reveal>
          <div class="plate-frame">
            <img src="/images/fig-01-desk.jpg" alt="The desk at 7:00 AM — laptop, camera and coffee, in black and white" loading="lazy" />
          </div>
          <figcaption class="mono">
            <span>Fig. 01 — The desk, 7:00 AM</span>
            <span>Biñan, Laguna</span>
          </figcaption>
        </figure>

        <div class="practice-copy">
          <p v-reveal>
            I'm a full-time developer based in Biñan, Laguna. Most of my work lives in the
            Laravel × Vue.js stack — the kind where a single feature touches the form on the
            screen and the migration three layers down. I care about the unglamorous parts:
            validation, loading states, and the error nobody planned for.
          </p>
          <p v-reveal="80">
            Intensity is the wrong frame. What I actually run on is consistency — small, boring,
            repeated. GitHub streaks, monthly posts, and runs that don't care how motivated I feel.
          </p>
          <p v-reveal="140">
            Since 2024 I've been at SVEN shipping client work across e-commerce and marketing
            sites — the kind of projects where the deadlines are real and the Lighthouse score matters.
          </p>

          <dl class="principles" v-reveal="200">
            <div class="p-row" v-for="p in principles" :key="p.k">
              <dt class="mono">{{ p.k }}</dt>
              <dd>{{ p.v }}</dd>
            </div>
          </dl>

          <blockquote class="pull" v-reveal="260">
            “Not a productivity guru — not a 4 AM wake-up, ice-bath, no-sugar-coded dashboard.
            Just two rules: push something to GitHub every day, and publish one post a month.”
          </blockquote>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHead from './SectionHead.vue'

const principles = [
  { k: 'Practice', v: 'Wake 5 · Run · Deep work 4h · Ship 1 thing' },
  { k: 'Stack', v: 'Vue 3 · TS · Tailwind · Laravel · PHP · MySQL · Node' },
  { k: 'Off hours', v: 'Reading · Basketball · Coffee · Strava' },
]
</script>

<style scoped>
.practice {
  padding: clamp(56px, 10vh, 120px) clamp(20px, 4vw, 56px);
}

.practice-grid {
  margin-top: clamp(32px, 5vh, 60px);
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: clamp(28px, 4.5vw, 72px);
  align-items: start;
}

.plate {
  margin: 0;
}

.plate-frame {
  border: 1px solid var(--ink);
  padding: 10px;
  background: var(--paper-2);
}

.plate-frame img {
  width: 100%;
  aspect-ratio: 4 / 4.6;
  object-fit: cover;
  filter: grayscale(1) contrast(1.08) brightness(0.97);
}

.plate figcaption {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: var(--taupe);
  padding-top: 10px;
}

.practice-copy p {
  margin: 0 0 18px;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--ink-soft);
  max-width: 58ch;
}

.principles {
  margin: 26px 0 0;
  border-top: 1px solid var(--hairline-strong);
}

.p-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid var(--hairline);
}

.p-row dt {
  color: var(--rust);
  padding-top: 2px;
}

.p-row dd {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.pull {
  margin: 28px 0 0;
  padding: 4px 0 4px 18px;
  border-left: 2px solid var(--rust);
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(19px, 2vw, 24px);
  line-height: 1.4;
  color: var(--ink);
  max-width: 46ch;
}

@media (max-width: 960px) {
  .practice-grid {
    grid-template-columns: 1fr;
  }
}
</style>
