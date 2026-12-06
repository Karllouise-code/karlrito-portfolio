export const DRAG_DISMISS_PX = 120;
export const DRAG_DISMISS_RATIO = 0.25;
export const DRAG_DISMISS_VELOCITY = 0.5;

export const shouldDismissDrag = ({ dy, panelHeight, velocity }) =>
  dy > 0 && (dy >= DRAG_DISMISS_PX || (panelHeight > 0 && dy >= panelHeight * DRAG_DISMISS_RATIO) || velocity > DRAG_DISMISS_VELOCITY);
