const introScreen = document.getElementById('intro-screen');
const mainContent = document.getElementById('main-content');
const openGiftBtn = document.getElementById('open-gift-btn');

const audio = document.getElementById('voice-audio');
const playBtn = document.getElementById('play-btn');
const visualizer = document.getElementById('visualizer');
const audioStatus = document.getElementById('audio-status');

const photoModal = document.getElementById('photo-modal');
const photoModalBackdrop = document.getElementById('photo-modal-backdrop');
const photoModalClose = document.getElementById('photo-modal-close');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');

// Abre o site e dispara os confetes
openGiftBtn.addEventListener('click', () => {
  introScreen.classList.add('is-hidden');
  mainContent.classList.add('is-visible');

  if (typeof confetti === 'function') {
    confetti({
      particleCount: 110,
      spread: 75,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 }
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 }
      });
    }, 280);
  }
});

// Controle do player de áudio
playBtn.addEventListener('click', async () => {
  try {
    if (audio.paused) {
      await audio.play();
      playBtn.textContent = '⏸';
      visualizer.classList.add('is-playing');
      audioStatus.textContent = 'Tocando sua mensagem...';
    } else {
      audio.pause();
      playBtn.textContent = '▶';
      visualizer.classList.remove('is-playing');
      audioStatus.textContent = 'Pausado';
    }
  } catch (err) {
    audioStatus.textContent = 'Verifique se o arquivo de áudio está na pasta correta.';
  }
});

audio.addEventListener('ended', () => {
  playBtn.textContent = '▶';
  visualizer.classList.remove('is-playing');
  audioStatus.textContent = 'Mensagem concluída 💖';
});

// Abre foto ampliada ao clicar em qualquer Polaroid
function openPhotoModal(polaroid) {
  const img = polaroid.querySelector('img');
  const caption = polaroid.querySelector('.polaroid-caption');

  if (!img) return;

  modalImg.src = img.currentSrc || img.src;
  modalImg.alt = img.alt || 'Foto ampliada';
  modalCaption.textContent = caption ? caption.textContent : '';

  photoModal.classList.add('is-open');
  photoModal.setAttribute('aria-hidden', 'false');
}

function closePhotoModal() {
  photoModal.classList.remove('is-open');
  photoModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.polaroid').forEach((card) => {
  card.addEventListener('click', () => openPhotoModal(card));
});

photoModalClose.addEventListener('click', closePhotoModal);
photoModalBackdrop.addEventListener('click', closePhotoModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && photoModal.classList.contains('is-open')) {
    closePhotoModal();
  }
});

// Fallback visual caso alguma foto ainda não esteja na pasta durante os testes
document.querySelectorAll('.polaroid img').forEach((img, index) => {
  img.addEventListener('error', () => {
    const svg = encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
        <rect width="400" height="400" fill="#2b2654"/>
        <text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle" fill="#ffd6e0" font-family="sans-serif" font-size="22" font-weight="bold">
          Foto ${index + 1}
        </text>
        <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#b8b2d8" font-family="sans-serif" font-size="15">
          Coloque o arquivo na pasta
        </text>
      </svg>
    `);
    img.src = `data:image/svg+xml;charset=UTF-8,${svg}`;
  });
});