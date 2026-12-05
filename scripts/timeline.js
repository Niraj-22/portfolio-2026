/**
 * Timeline scroll animations and interactions
 */

import { isReducedMotion, throttle } from './utils.js';

/**
 * Initialize timeline scroll animations
 * @param {NodeListOf<HTMLElement>} items
 */
export function initTimeline(items) {
  if (isReducedMotion()) {
    items.forEach(item => {
      item.classList.add('visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -100px 0px',
      threshold: 0.1
    }
  );

  items.forEach(item => observer.observe(item));
}

/**
 * Initialize metric count-up animations
 * @param {NodeListOf<HTMLElement>} metrics
 */
export function initMetrics(metrics) {
  if (isReducedMotion()) {
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const valueEl = entry.target.querySelector('.metric-value');
          const target = parseFloat(valueEl.dataset.value);
          const prefix = valueEl.dataset.prefix || '';
          const suffix = valueEl.dataset.suffix || '';

          import('./utils.js').then(({ animateCountUp }) => {
            animateCountUp(valueEl, target, 1200, prefix, suffix);
          });

          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.5
    }
  );

  // Observe each metric-badge that has a .metric-value with data-value
  metrics.forEach(metric => {
    const valueEl = metric.querySelector('.metric-value[data-value]');
    if (valueEl) {
      observer.observe(metric);
    }
  });
}
