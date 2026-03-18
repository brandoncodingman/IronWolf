const music = document.getElementById('background-music');
const musicToggleButton = document.getElementById('music-toggle');

function toggleMusic() {
    if (music.paused) {
        music.play();
        musicToggleButton.textContent = "Music Off";
    } else {
        music.pause();
        musicToggleButton.textContent = "Music On";
    }
}

// Autoplay requires user gesture on most browsers — start on first interaction
document.addEventListener('click', function startMusic() {
    music.play().then(() => {
        musicToggleButton.textContent = "Music Off";
    }).catch(() => {});
    document.removeEventListener('click', startMusic);
}, { once: true });

musicToggleButton.addEventListener('click', toggleMusic);
