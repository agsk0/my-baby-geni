const audio = document.getElementById('bgMusic');
const enterBtn = document.getElementById('enterBtn');
const musicBtn = document.getElementById('musicBtn');
const musicToggle = document.getElementById('musicToggle');
const revealItems = document.querySelectorAll('.reveal');
const pageLinks = document.querySelectorAll('a[href$=".html"]');

function saveMusicState(isPlaying) {
  localStorage.setItem('musicPlaying', isPlaying ? 'true' : 'false');
}

function saveMusicTime() {
  if (!audio) return;
  localStorage.setItem('musicTime', audio.currentTime.toString());
}

function loadMusicTime() {
  if (!audio) return;

  const savedTime = localStorage.getItem('musicTime');
  if (!savedTime) return;

  audio.currentTime = parseFloat(savedTime) || 0;
}

function updateButtons() {
  const isPlaying = localStorage.getItem('musicPlaying') === 'true';

  if (musicBtn) {
    musicBtn.textContent = isPlaying ? 'Music On' : 'Music Off';
  }

  if (musicToggle) {
    musicToggle.textContent = isPlaying ? 'Music On' : 'Music Off';
  }
}

function startMusic() {
  if (!audio) return;

  audio.volume = 0.3;
  loadMusicTime();

  audio.play()
    .then(() => {
      saveMusicState(true);
      updateButtons();
    })
    .catch((error) => {
      console.log('Music could not start:', error);
    });
}

function stopMusic() {
  if (!audio) return;

  saveMusicTime();
  audio.pause();
  saveMusicState(false);
  updateButtons();
}

function toggleMusic() {
  if (!audio) return;

  if (audio.paused) {
    startMusic();
  } else {
    stopMusic();
  }
}

if (musicBtn) {
  musicBtn.addEventListener('click', toggleMusic);
}

if (musicToggle) {
  musicToggle.addEventListener('click', toggleMusic);
}

if (enterBtn) {
  enterBtn.addEventListener('click', (event) => {
    event.preventDefault();
    startMusic();
    saveMusicTime();

    setTimeout(() => {
      window.location.href = 'home.html';
    }, 150);
  });
}

pageLinks.forEach((link) => {
  link.addEventListener('click', () => {
    saveMusicTime();
  });
});

window.addEventListener('beforeunload', () => {
  saveMusicTime();
});

window.addEventListener('DOMContentLoaded', () => {
  updateButtons();

  if (audio) {
    audio.volume = 0.3;

    const shouldPlay = localStorage.getItem('musicPlaying') === 'true';

    if (shouldPlay) {
      loadMusicTime();
      audio.play().catch(() => {});
    }
  }

  if (revealItems.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.12
    });

    revealItems.forEach((item) => observer.observe(item));
  }
});