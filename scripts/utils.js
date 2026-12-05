/**
 * Utility functions for Portfolio 2026
 */

/**
 * Checks if user prefers reduced motion
 * @returns {boolean}
 */
export function isReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Throttles execution of a function
 * @param {Function} fn
 * @param {number} waitMs
 * @returns {Function}
 */
export function throttle(fn, waitMs = 100) {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= waitMs) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
}

/**
 * Animate number count-up effect smoothly
 * @param {HTMLElement} el
 * @param {number} target
 * @param {number} duration
 * @param {string} prefix
 * @param {string} suffix
 */
export function animateCountUp(el, target, duration = 1200, prefix = '', suffix = '') {
  if (isReducedMotion()) {
    el.textContent = `${prefix}${target}${suffix}`;
    return;
  }

  const startTime = performance.now();
  const isFloat = target.toString().includes('.');
  const decimals = isFloat ? target.toString().split('.')[1].length : 0;

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic: 1 - (1 - t)^3
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const current = target * easeProgress;

    el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = `${prefix}${target}${suffix}`;
    }
  }

  requestAnimationFrame(step);
}
