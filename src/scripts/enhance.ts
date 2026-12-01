// Progressive enhancement: charts grow in once when scrolled into view; the demo video
// plays only while visible and never when the visitor prefers reduced motion.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const charts = document.querySelectorAll<HTMLElement>('[data-animate]');
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.35 },
  );
  charts.forEach((c) => io.observe(c));
} else {
  charts.forEach((c) => c.classList.add('in'));
}

document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((video) => {
  const frame = video.parentElement!;
  const btn = frame.querySelector<HTMLButtonElement>('[data-video-toggle]');
  let userPaused = reduce;

  const sync = () => {
    const playing = !video.paused;
    frame.classList.toggle('playing', playing);
    btn?.setAttribute('aria-label', playing ? 'Pause demo' : 'Play demo');
  };
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);

  btn?.addEventListener('click', () => {
    if (video.paused) {
      userPaused = false;
      video.play().catch(() => {});
    } else {
      userPaused = true;
      video.pause();
    }
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused) video.play().catch(() => {});
        else if (!e.isIntersecting && !video.paused) video.pause();
      },
      { threshold: 0.4 },
    ).observe(video);
  }
});
