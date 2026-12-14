const YOUTUBE_EMBED_URL =
  'https://www.youtube-nocookie.com/embed/2bEgLboJyPY?autoplay=1&rel=0';
const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=PT.+Bayu+Bagus+Bakery+Baron+Nganjuk&t=&z=16&ie=UTF8&iwloc=&output=embed';

export function initMediaEmbeds(): void {
  const ambientVideo = document.getElementById('ambient-factory-video') as HTMLVideoElement | null;
  if (ambientVideo) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = true;

    const syncPlayback = (): void => {
      if (prefersReduced.matches || document.hidden || !inView) {
        ambientVideo.pause();
      } else {
        void ambientVideo.play().catch(() => {});
      }
    };

    prefersReduced.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          syncPlayback();
        },
        { threshold: 0.1 }
      );
      io.observe(ambientVideo);
    }

    syncPlayback();
  }

  const playBtn = document.getElementById('play-company-video');
  const videoSlot = document.getElementById('video-slot');

  if (playBtn && videoSlot) {
    playBtn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = YOUTUBE_EMBED_URL;
      iframe.title = 'Company Profile PT Bayu Bagus Bakery 2022';
      iframe.className = 'w-full aspect-video border-0 bg-[var(--ink)]';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      videoSlot.replaceChildren(iframe);
    });
  }

  const toggleMapBtn = document.getElementById('toggle-map-btn');
  const mapPanel = document.getElementById('map-panel');
  const mapSlot = document.getElementById('map-frame-slot');

  if (toggleMapBtn && mapPanel && mapSlot) {
    let mapLoaded = false;

    toggleMapBtn.addEventListener('click', () => {
      const isHidden = mapPanel.classList.contains('hidden');
      mapPanel.classList.toggle('hidden', !isHidden);
      toggleMapBtn.setAttribute('aria-expanded', String(isHidden));
      toggleMapBtn.textContent = isHidden ? 'Tutup peta lokasi' : 'Buka peta lokasi';

      if (isHidden && !mapLoaded) {
        const iframe = document.createElement('iframe');
        iframe.src = GOOGLE_MAPS_EMBED_URL;
        iframe.title = 'Peta lokasi pabrik PT Bayu Bagus Bakery di Baron, Nganjuk';
        iframe.className = 'w-full h-full border-0';
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'no-referrer-when-downgrade';
        mapSlot.replaceChildren(iframe);
        mapLoaded = true;
      }

      if (isHidden) {
        mapPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
}
