import { hideSplash } from 'react-native-splash-view';

let hidden = false;

/** Hides the native splash once (safe to call from several places). */
export function hideSplashOnce() {
  if (hidden) return;
  hidden = true;
  hideSplash();
}

/**
 * Hides the native splash after the JS background has been laid out and had a moment to draw its SVG
 * (react-native-svg draws asynchronously), so the native splash never fades out onto an empty window.
 */
export function hideSplashWhenBackgroundReady() {
  if (hidden) return;
  setTimeout(hideSplashOnce, 150);
}
