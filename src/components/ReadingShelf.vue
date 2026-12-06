<template>
  <section v-if="orderedBooks.length" class="reading-shelf dark-background">
    <div class="container">
      <div class="reading-shelf-heading" data-aos="fade-up">
        <div>
          <h2><i class="bi bi-book-half"></i> Currently Reading</h2>
          <p>Books on my nightstand — in progress and finished.</p>
        </div>
        <div v-if="pages > 1" class="slider-controls">
          <button type="button" class="slider-arrow" aria-label="Previous books" :disabled="!canGoPrev" @click="go(-1)">
            <i class="bi bi-chevron-left"></i>
          </button>
          <button type="button" class="slider-arrow" aria-label="Next books" :disabled="!canGoNext" @click="go(1)">
            <i class="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>

      <div ref="track" class="book-track" tabindex="0" aria-label="Currently reading books" @scroll.passive="onScroll">
        <div v-for="book in orderedBooks" :key="book.title" class="book-slide">
          <article class="book-card">
            <button
              type="button"
              class="book-card-trigger"
              :aria-label="`View details for ${book.title}`"
              aria-haspopup="dialog"
              @pointerdown="onPointerDown"
              @click="onCardClick(book, $event)"
            ></button>
            <div class="book-cover">
              <div
                v-if="book.cover && !failedCovers[book.title]"
                class="book-cover-blur"
                :style="{ backgroundImage: `url('${book.cover}')` }"
                aria-hidden="true"
              ></div>
              <img
                v-if="book.cover && !failedCovers[book.title]"
                :src="book.cover"
                :alt="`Cover of ${book.title}`"
                @error="failedCovers[book.title] = true"
              />
              <div v-else class="book-cover-fallback" aria-hidden="true">
                <i class="bi bi-book"></i>
                <span>{{ initials(book.title) }}</span>
              </div>
            </div>

            <div class="book-info">
              <span class="book-status" :class="book.status">
                {{ book.status === 'reading' ? 'Reading' : 'Finished' }}
              </span>
              <h3 class="book-title">{{ book.title }}</h3>
              <p class="book-author">{{ book.author }}</p>

              <div v-if="book.rating > 0" class="book-rating" :aria-label="`Rated ${book.rating} out of 5`">
                <i v-for="star in 5" :key="star" :class="starClass(book.rating, star)"></i>
                <span class="rating-value">{{ book.rating.toFixed(1) }}</span>
              </div>
              <p v-else class="book-rating unrated">Not rated yet</p>

              <p class="book-note">{{ book.note }}</p>
            </div>
          </article>
        </div>
      </div>

      <div v-if="pages > 1" class="slider-dots" role="group" aria-label="Book pages">
        <button
          v-for="page in pages"
          :key="page"
          type="button"
          class="slider-dot"
          :class="{ active: page - 1 === activePage }"
          :aria-label="`Go to book page ${page}`"
          :aria-current="page - 1 === activePage ? 'true' : null"
          @click="scrollToPage(page - 1)"
        ></button>
      </div>

      <BookDetailsModal :book="selectedBook" :open="modalOpen" @close="closeModal" />
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { books, sortBooks } from '@/data/books.js';
import { initials, starClass } from '@/utils/bookDisplay.js';
import BookDetailsModal from '@/components/BookDetailsModal.vue';

const track = ref(null);
const failedCovers = ref({});
const cardsPerView = ref(3);
const activePage = ref(0);
const selectedBook = ref(null);
const modalOpen = ref(false);

let programmaticScroll = false;
let scrollEndTimer = null;
let pointerStart = null;

const orderedBooks = computed(() => sortBooks(books));
const pages = computed(() => Math.max(1, Math.ceil(orderedBooks.value.length / cardsPerView.value)));
const canGoPrev = computed(() => activePage.value > 0);
const canGoNext = computed(() => activePage.value < pages.value - 1);

const step = () => {
  const el = track.value;
  if (!el) return 0;
  const card = el.querySelector('.book-slide');
  if (!card) return 0;
  const styles = window.getComputedStyle(el);
  const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
  return card.getBoundingClientRect().width + gap;
};

const finishProgrammaticScroll = () => {
  const el = track.value;
  if (el) el.removeEventListener('scrollend', finishProgrammaticScroll);
  if (scrollEndTimer !== null) {
    clearTimeout(scrollEndTimer);
    scrollEndTimer = null;
  }
  programmaticScroll = false;
};

const onScroll = () => {
  if (programmaticScroll) return;
  const el = track.value;
  if (!el) return;
  const maxScroll = el.scrollWidth - el.clientWidth;
  if (maxScroll <= 0) {
    activePage.value = 0;
    return;
  }
  const ratio = el.scrollLeft / maxScroll;
  activePage.value = Math.min(pages.value - 1, Math.max(0, Math.round(ratio * (pages.value - 1))));
};

const scrollToPage = (page, behavior = 'smooth') => {
  const el = track.value;
  if (!el) return;
  const maxScroll = el.scrollWidth - el.clientWidth;
  const left = Math.max(0, Math.min(page * step() * cardsPerView.value, maxScroll));
  finishProgrammaticScroll();
  programmaticScroll = true;
  el.addEventListener('scrollend', finishProgrammaticScroll);
  scrollEndTimer = setTimeout(finishProgrammaticScroll, 600);
  el.scrollTo({ left, behavior });
  activePage.value = page;
};

const go = (delta) => {
  const target = Math.min(Math.max(activePage.value + delta, 0), pages.value - 1);
  scrollToPage(target);
};

const openBook = (book) => {
  selectedBook.value = book;
  modalOpen.value = true;
};

const closeModal = () => {
  modalOpen.value = false;
};

const onPointerDown = (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  pointerStart = { x: event.clientX, y: event.clientY, at: Date.now() };
};

const onCardClick = (book, event) => {
  const start = pointerStart;
  pointerStart = null;
  if (event.detail > 0 && start && Date.now() - start.at < 1000) {
    const dx = Math.abs(event.clientX - start.x);
    const dy = Math.abs(event.clientY - start.y);
    if (dx > 8 || dy > 8) return;
  }
  openBook(book);
};

const updateCardsPerView = () => {
  const width = window.innerWidth;
  const next = width <= 576 ? 1 : width <= 992 ? 2 : 3;
  const changed = next !== cardsPerView.value;
  cardsPerView.value = next;
  nextTick(() => {
    if (changed) {
      scrollToPage(Math.min(activePage.value, pages.value - 1), 'auto');
    } else {
      onScroll();
    }
  });
};

onMounted(() => {
  updateCardsPerView();
  window.addEventListener('resize', updateCardsPerView);
});

onBeforeUnmount(() => {
  finishProgrammaticScroll();
  window.removeEventListener('resize', updateCardsPerView);
});
</script>

<style lang="scss" scoped>
$blog-accent: #e6a817;
$blog-mono: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;

.reading-shelf {
  padding: 20px 0 60px;

  > .container {
    max-width: 960px;
  }

  .reading-shelf-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 10px;

    h2 {
      font-size: 2rem;
      font-weight: 800;
      color: #e8ecf1;
      margin-bottom: 0.4rem;

      i {
        color: $blog-accent;
        margin-right: 0.5rem;
      }
    }

    p {
      color: rgba(255, 255, 255, 0.55);
      font-size: 0.95rem;
      margin: 0;
    }
  }

  .slider-controls {
    display: flex;
    gap: 0.5rem;
  }

  .slider-arrow {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid rgba($blog-accent, 0.3);
    background: rgba($blog-accent, 0.08);
    color: $blog-accent;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;

    &:hover:not(:disabled) {
      background: rgba($blog-accent, 0.18);
      border-color: $blog-accent;
    }

    &:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
  }

  .book-track {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    scrollbar-width: none;
    padding: 10px 0;

    &::-webkit-scrollbar {
      display: none;
    }

    &:focus-visible {
      outline: 2px solid rgba($blog-accent, 0.5);
      outline-offset: 4px;
    }
  }

  .book-slide {
    flex: 0 0 calc((100% - 2rem) / 3);
    scroll-snap-align: start;
  }

  .slider-dots {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  .slider-dot {
    width: 8px;
    height: 8px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    cursor: pointer;
    transition: all 0.2s;

    &.active {
      background: $blog-accent;
      transform: scale(1.25);
    }
  }

  .book-card {
    position: relative;
    background: var(--surface-color);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    overflow: hidden;
    height: 100%;
    max-width: 320px;
    margin-inline: auto;
    display: flex;
    flex-direction: column;
    transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);

    &:hover,
    &:focus-within {
      transform: translateY(-6px);
      border-color: rgba($blog-accent, 0.3);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
    }
  }

  .book-card-trigger {
    position: absolute;
    inset: 0;
    z-index: 3;
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    border-radius: 12px;
    background: transparent;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid rgba($blog-accent, 0.8);
      outline-offset: -4px;
    }
  }

  .book-cover {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    background: rgba(0, 0, 0, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.06), rgba(0, 0, 0, 0.44));
    }

    .book-cover-blur {
      position: absolute;
      inset: -10%;
      background-size: cover;
      background-position: center;
      filter: blur(16px) saturate(0.85);
      transform: scale(1.08);
      opacity: 0.55;
    }

    img {
      position: relative;
      z-index: 2;
      width: auto;
      height: calc(100% - 22px);
      max-width: calc(100% - 22px);
      object-fit: contain;
      border-radius: 4px;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55);
    }

    .book-cover-fallback {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      color: rgba($blog-accent, 0.7);

      i {
        font-size: 2rem;
      }

      span {
        font-family: $blog-mono;
        font-size: 0.8rem;
        letter-spacing: 1px;
      }
    }
  }

  .book-info {
    padding: 1.1rem 1.15rem 1.25rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .book-status {
    align-self: flex-start;
    font-family: $blog-mono;
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 0.15rem 0.5rem;
    border-radius: 3px;
    margin-bottom: 0.6rem;

    &.reading {
      color: $blog-accent;
      background: rgba($blog-accent, 0.12);
      border: 1px solid rgba($blog-accent, 0.3);
    }

    &.finished {
      color: #8b949e;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
  }

  .book-title {
    font-size: 1.05rem;
    font-weight: 700;
    color: #e8ecf1;
    margin-bottom: 0.2rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .book-author {
    color: #8b949e;
    font-size: 0.85rem;
    margin-bottom: 0.6rem;
  }

  .book-rating {
    color: $blog-accent;
    font-size: 0.85rem;
    margin-bottom: 0.6rem;

    i {
      margin-right: 2px;
    }

    .rating-value {
      color: #8b949e;
      font-family: $blog-mono;
      font-size: 0.75rem;
      margin-left: 0.35rem;
    }

    &.unrated {
      color: #8b949e;
      font-family: $blog-mono;
      font-size: 0.75rem;
    }
  }

  .book-note {
    color: rgba(255, 255, 255, 0.55);
    font-size: 0.85rem;
    line-height: 1.5;
    margin-bottom: 0.8rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

}

@media (prefers-reduced-motion: reduce) {
  .reading-shelf .book-card {
    transition: none;
  }
}

@media (max-width: 992px) {
  .reading-shelf .book-slide {
    flex-basis: calc((100% - 1rem) / 2);
  }
}

@media (max-width: 576px) {
  .reading-shelf .book-slide {
    flex-basis: 100%;
  }

  .reading-shelf .reading-shelf-heading {
    align-items: flex-start;
  }
}
</style>
