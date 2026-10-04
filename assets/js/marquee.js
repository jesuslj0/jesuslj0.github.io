// Ralentiza suavemente el marquee de tech stack al hacer hover (sin pausarlo)
(() => {
  const marquee = document.querySelector('.tech-marquee');
  if (!marquee || !marquee.getAnimations) return;

  const SLOW = 0.25;
  const EASE = 0.08;
  let target = 1;
  let rate = 1;
  let raf = null;

  const step = () => {
    rate += (target - rate) * EASE;
    if (Math.abs(target - rate) < 0.005) rate = target;
    marquee.getAnimations({ subtree: true }).forEach((a) => {
      if (a.animationName === 'tech-scroll') a.updatePlaybackRate(rate);
    });
    raf = rate === target ? null : requestAnimationFrame(step);
  };
  const setTarget = (t) => {
    target = t;
    if (!raf) raf = requestAnimationFrame(step);
  };

  if (window.matchMedia('(hover: hover)').matches) {
    marquee.addEventListener('mouseenter', () => setTarget(SLOW));
    marquee.addEventListener('mouseleave', () => setTarget(1));
  }
})();
