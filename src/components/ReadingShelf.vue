<template>
  <section v-if="orderedBooks.length" class="reading-shelf dark-background" data-aos="fade-up">
    <div class="container">
      <div class="reading-shelf-heading">
        <h2><i class="bi bi-book-half"></i> Currently Reading</h2>
        <p>Books on my nightstand — in progress and finished.</p>
      </div>

      <div class="row g-4">
        <div
          v-for="(book, index) in orderedBooks"
          :key="book.title"
          class="col-12 col-md-6 col-lg-4"
          data-aos="fade-up"
          :data-aos-delay="index * 50"
        >
          <article class="book-card">
            <div class="book-cover">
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
              <a v-if="book.link" :href="book.link" target="_blank" rel="noopener noreferrer" class="book-link">
                View book <i class="bi bi-box-arrow-up-right"></i>
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue';
import { books, sortBooks } from '@/data/books.js';

const failedCovers = ref({});
const orderedBooks = computed(() => sortBooks(books));

const initials = (title) =>
  title.split(' ').filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase();

const starClass = (rating, star) => {
  if (rating >= star) return 'bi bi-star-fill';
  if (rating >= star - 0.5) return 'bi bi-star-half';
  return 'bi bi-star';
};
</script>

<style lang="scss" scoped>
$blog-accent: #e6a817;
$blog-mono: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;

.reading-shelf {
  padding-bottom: 60px;

  .reading-shelf-heading {
    margin-bottom: 30px;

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

  .book-card {
    background: var(--surface-color);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    overflow: hidden;
    height: 100%;
    display: flex;
    transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);

    &:hover {
      transform: translateY(-6px);
      border-color: rgba($blog-accent, 0.3);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
    }
  }

  .book-cover {
    width: 110px;
    min-width: 110px;
    background: rgba(0, 0, 0, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .book-cover-fallback {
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
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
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
  }

  .book-link {
    margin-top: auto;
    color: $blog-accent;
    font-family: $blog-mono;
    font-size: 0.8rem;
    text-decoration: none;

    i {
      margin-left: 4px;
    }

    &:hover {
      color: #f0c040;
    }
  }
}

@media (max-width: 576px) {
  .reading-shelf .book-card {
    flex-direction: column;
  }

  .reading-shelf .book-cover {
    width: 100%;
    min-width: unset;
    height: 120px;
  }
}
</style>
