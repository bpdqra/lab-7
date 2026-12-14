document.addEventListener('DOMContentLoaded', () => {
  const viewButtons = document.querySelectorAll('.view-btn');
  const navItems = document.querySelectorAll('.nav-item');
  const playableItems = document.querySelectorAll('[data-track-title]');
  const likeButtons = document.querySelectorAll('.track-row__like');

  const playerCover = document.getElementById('playerCover');
  const playerTitle = document.getElementById('playerTitle');
  const playerArtist = document.getElementById('playerArtist');
  const totalTime = document.getElementById('totalTime');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playerLikeBtn = document.getElementById('playerLikeBtn');
  const heroPlayBtn = document.getElementById('heroPlayBtn');

  const tariffModal = document.getElementById('tariffModal');
  const openTariffBtn = document.getElementById('openTariffBtn');
  const openTariffFooter = document.getElementById('openTariffFooter');
  const closeTariffBtn = document.getElementById('closeTariffBtn');
  const confirmTariffBtn = document.getElementById('confirmTariffBtn');

  let manualView = null;
  let isPlaying = false;

  // Переключение Desktop / Mobile
  function applyViewMode(mode) {
    const isMobile = mode === 'mobile';
    document.body.classList.toggle('is-mobile', isMobile);

    viewButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === mode);
    });
  }

  function syncResponsiveView() {
    if (manualView) {
      applyViewMode(manualView);
      return;
    }
    const autoMode = window.innerWidth <= 768 ? 'mobile' : 'desktop';
    applyViewMode(autoMode);
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      manualView = btn.dataset.view;
      applyViewMode(manualView);
    });
  });

  window.addEventListener('resize', () => {
    manualView = null;
    syncResponsiveView();
  });

  syncResponsiveView();

  // Навигация в меню
  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      navItems.forEach((nav) => nav.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Запуск трека или альбома
  playableItems.forEach((item) => {
    item.addEventListener('click', (event) => {
      if (event.target.closest('.track-row__like')) return;

      const { trackTitle, trackArtist, trackCover, trackTime } = item.dataset;
      if (trackTitle) playerTitle.textContent = trackTitle;
      if (trackArtist) playerArtist.textContent = trackArtist;
      if (trackCover) playerCover.src = trackCover;
      if (trackTime) totalTime.textContent = trackTime;

      document.querySelectorAll('.track-row').forEach((row) => {
        row.classList.toggle('active-track', row === item);
      });

      isPlaying = true;
      playPauseBtn.textContent = '⏸';
    });
  });

  if (heroPlayBtn) {
    heroPlayBtn.addEventListener('click', () => {
      isPlaying = true;
      playPauseBtn.textContent = '⏸';
    });
  }

  // Управление плеером
  playPauseBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
  });

  likeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const liked = btn.classList.toggle('liked');
      btn.textContent = liked ? '♥' : '♡';
    });
  });

  playerLikeBtn.addEventListener('click', () => {
    const liked = playerLikeBtn.classList.toggle('liked');
    playerLikeBtn.textContent = liked ? '♥' : '♡';
    playerLikeBtn.style.color = liked ? '#e84a9a' : '';
  });

  // Окно тарифного плана
  function openTariff() {
    tariffModal.hidden = false;
  }

  function closeTariff() {
    tariffModal.hidden = true;
  }

  if (openTariffBtn) openTariffBtn.addEventListener('click', openTariff);
  if (openTariffFooter) openTariffFooter.addEventListener('click', openTariff);
  if (closeTariffBtn) closeTariffBtn.addEventListener('click', closeTariff);

  tariffModal.addEventListener('click', (event) => {
    if (event.target === tariffModal) closeTariff();
  });

  if (confirmTariffBtn) {
    confirmTariffBtn.addEventListener('click', () => {
      confirmTariffBtn.textContent = 'Подписка активна ✓';
      setTimeout(closeTariff, 900);
    });
  }
});
