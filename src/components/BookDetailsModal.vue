<template>
  <dialog
    ref="dialog"
    class="book-modal"
    :class="{ 'is-closing': closing, 'is-dragging': dragging, 'is-snapping': snapping }"
    :style="{ '--modal-drag-y': `${dragY}px` }"
    aria-labelledby="book-modal-title"
    @cancel.prevent="requestClose"
    @close="onClose"
    @click="onBackdropClick"
  >
    <div v-if="book" class="book-modal-panel">
      <div
        class="book-modal-grab"
        aria-hidden="true"
        @pointerdown="onDragStart"
        @pointermove="onDragMove"
        @pointerup="onDragEnd"
        @pointercancel="onDragCancel"
        @lostpointercapture="onLostPointerCapture"
      >
        <span></span>
      </div>
      <button ref="closeButton" type="button" class="book-modal-close" aria-label="Close book details" @click="requestClose">
        <i class="bi bi-x-lg" aria-hidden="true"></i>
      </button>

      <div class="book-modal-cover">
        <div
          v-if="book.cover && !failedCover"
          class="book-modal-cover-blur"
          :style="{ backgroundImage: `url('${book.cover}')` }"
          aria-hidden="true"
        ></div>
        <img
          v-if="book.cover && !failedCover"
          :src="book.cover"
          :alt="`Cover of ${book.title}`"
          @error="failedCover = true"
        />
        <div v-else class="book-modal-cover-fallback" aria-hidden="true">
          <i class="bi bi-book"></i>
          <span>{{ initials(book.title) }}</span>
        </div>
      </div>

      <div class="book-modal-body">
        <span class="book-status" :class="book.status">
          {{ book.status === 'reading' ? 'Reading' : 'Finished' }}
        </span>
        <h3 id="book-modal-title" class="book-modal-title">{{ book.title }}</h3>
        <p class="book-modal-author">{{ book.author }}</p>

        <div v-if="book.rating > 0" class="book-rating" :aria-label="`Rated ${book.rating} out of 5`">
          <i v-for="star in 5" :key="star" :class="starClass(book.rating, star)"></i>
          <span class="rating-value">{{ book.rating.toFixed(1) }}</span>
        </div>
        <p v-else class="book-rating unrated">Not rated yet</p>

        <p v-if="formatFinishedDate(book.finishedDate)" class="book-modal-finished">
          Finished {{ formatFinishedDate(book.finishedDate) }}
        </p>

        <p class="book-modal-note">{{ book.note }}</p>

        <a
          v-if="book.link"
          :href="book.link"
          target="_blank"
          rel="noopener noreferrer"
          class="book-modal-link"
        >
          View on Goodreads <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
        </a>
        <a
          :href="goodreadsProfileUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="book-modal-profile"
        >
          View all my reviews <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  </dialog>
</template>

<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { goodreadsProfileUrl } from '@/data/books.js';
import { formatFinishedDate, initials, starClass } from '@/utils/bookDisplay.js';
import { shouldDismissDrag } from '@/utils/modalDrag.js';

const props = defineProps({
  book: { type: Object, default: null },
  open: { type: Boolean, default: false },
});

const emit = defineEmits(['close']);
const dialog = ref(null);
const closeButton = ref(null);
const failedCover = ref(false);
const closing = ref(false);
const dragging = ref(false);
const snapping = ref(false);
const dragY = ref(0);

let previouslyFocused = null;
let previousOverflow = '';
let closeTimer = null;
let dragState = null;
let snapTimer = null;

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

const clearCloseTimer = () => {
  if (closeTimer !== null) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }
};

const clearSnapTimer = () => {
  if (snapTimer !== null) {
    clearTimeout(snapTimer);
    snapTimer = null;
  }
};

const resetDrag = () => {
  dragging.value = false;
  snapping.value = false;
  dragY.value = 0;
  dragState = null;
  clearSnapTimer();
};

const show = async () => {
  if (!props.book || !dialog.value) return;
  if (closing.value) {
    clearCloseTimer();
    closing.value = false;
    resetDrag();
  }
  if (dialog.value.open) return;
  resetDrag();
  previouslyFocused = document.activeElement;
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  failedCover.value = false;
  try {
    dialog.value.showModal();
    await nextTick();
    closeButton.value?.focus();
  } catch {
    document.body.style.overflow = previousOverflow;
    previouslyFocused = null;
  }
};

const finishClose = () => {
  clearCloseTimer();
  if (dialog.value?.open) dialog.value.close();
};

const requestClose = ({ fromDrag = false } = {}) => {
  if (!dialog.value?.open || closing.value) return;
  if (!fromDrag) resetDrag();
  closing.value = true;
  if (prefersReducedMotion()) {
    finishClose();
    return;
  }
  clearCloseTimer();
  closeTimer = setTimeout(finishClose, 200);
};

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) show();
    else requestClose();
  },
  { flush: 'post' },
);

watch(
  () => props.book?.cover,
  () => {
    failedCover.value = false;
  },
);

const onClose = () => {
  clearCloseTimer();
  resetDrag();
  closing.value = false;
  document.body.style.overflow = previousOverflow;
  emit('close');
  nextTick(() => previouslyFocused?.focus?.());
};

const onBackdropClick = (event) => {
  if (event.target === dialog.value) requestClose();
};

const onDragStart = (event) => {
  if (!dialog.value?.open || closing.value) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  const panel = dialog.value.querySelector('.book-modal-panel');
  clearSnapTimer();
  snapping.value = false;
  dragging.value = true;
  dragY.value = 0;
  dragState = {
    pointerId: event.pointerId,
    startY: event.clientY,
    lastY: event.clientY,
    lastAt: event.timeStamp,
    velocity: 0,
    panelHeight: panel?.getBoundingClientRect().height ?? 0,
  };
  event.currentTarget.setPointerCapture?.(event.pointerId);
  event.preventDefault();
};

const onDragMove = (event) => {
  if (!dragging.value || !dragState || event.pointerId !== dragState.pointerId) return;
  const dt = event.timeStamp - dragState.lastAt;
  if (dt > 0) {
    dragState.velocity = (event.clientY - dragState.lastY) / dt;
    dragState.lastY = event.clientY;
    dragState.lastAt = event.timeStamp;
  }
  dragY.value = Math.max(0, event.clientY - dragState.startY);
};

const finishDrag = (pointerId) => {
  if (!dragging.value || !dragState || pointerId !== dragState.pointerId) return;
  const state = dragState;
  const dy = dragY.value;
  dragging.value = false;
  dragState = null;

  const shouldClose = shouldDismissDrag({ dy, panelHeight: state.panelHeight, velocity: state.velocity });
  if (shouldClose) {
    clearSnapTimer();
    snapping.value = false;
    dragY.value = state.panelHeight + 40;
    requestClose({ fromDrag: true });
    return;
  }

  if (dy === 0) return;
  snapping.value = true;
  dragY.value = 0;
  clearSnapTimer();
  snapTimer = setTimeout(() => {
    snapping.value = false;
    snapTimer = null;
  }, 180);
};

const onDragEnd = (event) => {
  if (!dragging.value || !dragState || event.pointerId !== dragState.pointerId) return;
  const target = event.currentTarget;
  const pointerId = event.pointerId;
  finishDrag(pointerId);
  if (target.hasPointerCapture?.(pointerId)) {
    target.releasePointerCapture(pointerId);
  }
};

const onDragCancel = () => {
  resetDrag();
};

const onLostPointerCapture = () => {
  if (dragging.value) resetDrag();
};

onBeforeUnmount(() => {
  clearCloseTimer();
  resetDrag();
  closing.value = false;
  if (dialog.value?.open) dialog.value.close();
  document.body.style.overflow = previousOverflow;
});
</script>

<style lang="scss" scoped>
$blog-accent: #e6a817;
$blog-mono: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;

.book-modal {
  width: min(760px, calc(100vw - 2rem));
  max-height: 90vh;
  padding: 0;
  border: 0;
  background: transparent;
  color: #e8ecf1;
  margin: auto;

  opacity: 1;
  transform: translateY(0) scale(1);
  transition:
    opacity 220ms ease,
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1);

  &::backdrop {
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(3px);
    opacity: 1;
    transition:
      opacity 200ms ease,
      backdrop-filter 200ms ease;
  }
}

.book-modal.is-closing {
  opacity: 0;
  transform: translateY(10px) scale(0.985);
  transition-duration: 200ms;
}

@starting-style {
  .book-modal[open] {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }

  .book-modal[open]::backdrop {
    opacity: 0;
    backdrop-filter: blur(0);
  }
}

.book-modal.is-closing::backdrop {
  opacity: 0;
  backdrop-filter: blur(0);
}

.book-modal-panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(220px, 300px) 1fr;
  gap: 1.5rem;
  max-height: 90vh;
  overflow-y: auto;
  padding: 1.5rem;
  background: #0b111a;
  border: 1px solid rgba($blog-accent, 0.25);
  border-radius: 16px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.6);
  transform: translateY(var(--modal-drag-y, 0px));
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.book-modal.is-dragging .book-modal-panel {
  transition: none;
}

.book-modal.is-snapping .book-modal-panel {
  transition-duration: 180ms;
}

.book-modal-grab {
  position: absolute;
  top: 0;
  left: 50%;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 92px;
  height: 24px;
  transform: translateX(-50%);
  cursor: grab;
  touch-action: none;

  span {
    width: 36px;
    height: 4px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
    transition:
      width 180ms ease,
      background 180ms ease;
  }

  &:hover span {
    background: rgba($blog-accent, 0.55);
  }
}

.book-modal.is-dragging .book-modal-grab {
  cursor: grabbing;
}

.book-modal.is-dragging .book-modal-grab span {
  width: 44px;
  background: rgba($blog-accent, 0.75);
}

.book-modal-close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.45);
  color: #e8ecf1;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: $blog-accent;
    border-color: rgba($blog-accent, 0.5);
  }
}

.book-modal-cover {
  position: relative;
  align-self: start;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.36));
  }

  .book-modal-cover-blur {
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

  .book-modal-cover-fallback {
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

.book-modal-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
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

.book-modal-title {
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.25;
  color: #e8ecf1;
  margin: 0 2rem 0.25rem 0;
}

.book-modal-author {
  color: #8b949e;
  margin-bottom: 0.8rem;
}

.book-rating {
  color: $blog-accent;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;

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

.book-modal-finished {
  color: #8b949e;
  font-family: $blog-mono;
  font-size: 0.75rem;
  margin-bottom: 0.8rem;
}

.book-modal-note {
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.9rem;
  line-height: 1.6;
  white-space: pre-line;
  margin-bottom: 1.1rem;
}

.book-modal-link,
.book-modal-profile {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: $blog-accent;
  font-family: $blog-mono;
  font-size: 0.8rem;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: #f0c040;
  }
}

.book-modal-link {
  padding: 0.5rem 0.85rem;
  border: 1px solid rgba($blog-accent, 0.4);
  border-radius: 6px;
  margin-bottom: 0.75rem;
}

.book-modal-profile {
  margin-top: auto;
}

@media (max-width: 640px) {
  .book-modal-panel {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 1.25rem;
  }

  .book-modal-cover {
    width: min(220px, 60vw);
    justify-self: center;
  }

  .book-modal-title {
    font-size: 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .book-modal,
  .book-modal::backdrop,
  .book-modal-panel,
  .book-modal-grab span,
  .book-modal-close {
    transition: none !important;
  }
}
</style>
