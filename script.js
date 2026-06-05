document.addEventListener('DOMContentLoaded', () => {
  const cursor = document.getElementById('cursor');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (!fine || reduce) return;

  let x = 0, y = 0, cx = 0, cy = 0;

  window.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
  });

  function loop() {
    cx += (x - cx) * 0.15;
    cy += (y - cy) * 0.15;
    if (cursor) {
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
    }
    requestAnimationFrame(loop);
  }
  loop();

  const interactiveElements = document.querySelectorAll('a, .portrait');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (cursor) {
        cursor.style.width = '50px';
        cursor.style.height = '50px';
        cursor.style.background = 'white';
      }
    });
    el.addEventListener('mouseleave', () => {
      if (cursor) {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.background = 'var(--accent)';
      }
    });
  });
});
