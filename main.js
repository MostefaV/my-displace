// Animate stat counters on home page
document.querySelectorAll('.stat-num').forEach(el => {
  const target = parseInt(el.dataset.target);
  if (!target) return;
  let start = 0;
  const duration = 1200;
  const step = 16;
  const increment = target / (duration / step);
  const timer = setInterval(() => {
    start = Math.min(start + increment, target);
    el.textContent = Math.floor(start);
    if (start >= target) clearInterval(timer);
  }, step);
});

// Animate progress bars when visible
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.style.getPropertyValue('--w') || bar.getAttribute('style').match(/--w:([\d%]+)/)?.[1] || '0%';
      observer.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.progress-bar').forEach(bar => {
  const w = getComputedStyle(bar).getPropertyValue('--w').trim();
  bar._targetW = w;
  bar.style.width = '0%';
  observer.observe(bar);
});

// Fix: re-apply after style is set
document.querySelectorAll('.progress-bar').forEach(bar => {
  const match = bar.getAttribute('style')?.match(/--w:\s*([\d.]+%)/);
  if (match) bar._w = match[1];
});

const obs2 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      if (bar._w) bar.style.width = bar._w;
      obs2.unobserve(bar);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.progress-bar').forEach(b => {
  b.style.width = '0%';
  obs2.observe(b);
});
