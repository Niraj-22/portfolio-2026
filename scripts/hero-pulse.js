export function initHeroPulse(fpsEl) {
  let lastTime = performance.now();
  let frames = 0;
  function update() {
    const now = performance.now();
    frames++;
    if (now - lastTime >= 1000) {
      fpsEl.textContent = Math.round((frames * 1000) / (now - lastTime));
      frames = 0;
      lastTime = now;
    }
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
