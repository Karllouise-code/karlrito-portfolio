import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DRAG_DISMISS_PX,
  DRAG_DISMISS_RATIO,
  DRAG_DISMISS_VELOCITY,
  shouldDismissDrag,
} from '../src/utils/modalDrag.js';

test('drag thresholds match the spec', () => {
  assert.equal(DRAG_DISMISS_PX, 120);
  assert.equal(DRAG_DISMISS_RATIO, 0.25);
  assert.equal(DRAG_DISMISS_VELOCITY, 0.5);
});

test('shouldDismissDrag dismisses at the pixel threshold', () => {
  assert.equal(shouldDismissDrag({ dy: 119, panelHeight: 800, velocity: 0 }), false);
  assert.equal(shouldDismissDrag({ dy: 120, panelHeight: 800, velocity: 0 }), true);
});

test('shouldDismissDrag dismisses at the panel-height ratio', () => {
  assert.equal(shouldDismissDrag({ dy: 99, panelHeight: 400, velocity: 0 }), false);
  assert.equal(shouldDismissDrag({ dy: 100, panelHeight: 400, velocity: 0 }), true);
});

test('shouldDismissDrag dismisses on a fast downward flick', () => {
  assert.equal(shouldDismissDrag({ dy: 40, panelHeight: 800, velocity: 0.5 }), false);
  assert.equal(shouldDismissDrag({ dy: 40, panelHeight: 800, velocity: 0.51 }), true);
});

test('shouldDismissDrag ignores zero and upward movement', () => {
  assert.equal(shouldDismissDrag({ dy: 0, panelHeight: 800, velocity: 0 }), false);
  assert.equal(shouldDismissDrag({ dy: 0, panelHeight: 800, velocity: -1 }), false);
});

test('shouldDismissDrag requires downward movement before dismissing', () => {
  assert.equal(shouldDismissDrag({ dy: 0, panelHeight: 0, velocity: 0 }), false);
  assert.equal(shouldDismissDrag({ dy: 10, panelHeight: 0, velocity: 0 }), false);
  assert.equal(shouldDismissDrag({ dy: 0, panelHeight: 800, velocity: 1 }), false);
});
