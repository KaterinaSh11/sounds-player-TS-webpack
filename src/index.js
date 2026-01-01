import './index.scss';

import rainSound from './assets/sounds/rain.mp3';
import summerSound from './assets/sounds/summer.mp3';
import winterSound from './assets/sounds/winter.mp3';

import rainBg from './assets/images/rainy-bg.jpg';
import summerBg from './assets/images/summer-bg.jpg';
import winterBg from './assets/images/winter-bg.jpg';

import cloudRain from './assets/icons/cloud-rain.svg';
import cloudSnow from './assets/icons/cloud-snow.svg';
import sun from './assets/icons/sun.svg';
import pause from './assets/icons/pause.svg';

const themes = {
  rain: { audio: rainSound, background: rainBg, icon: cloudRain },
  summer: { audio: summerSound, background: summerBg, icon: sun },
  winter: { audio: winterSound, background: winterBg, icon: cloudSnow },
};

const audio = new Audio();
audio.loop = true;
let currentSound = null;
let isPlaying = false;
let volume = 0.5;

const controls = document.getElementById('controls');
const volumeInput = document.getElementById('volume');

console.log('volume', volumeInput);
console.log('audio', audio);

function handlePlay(key) {
  if (currentSound === key) {
    if (audio.paused) {
      audio.play();
      isPlaying = true;
    } else {
      audio.pause();
      isPlaying = false;
    }
    updateButtons();
    return;
  }

  audio.pause();
  audio.currentTime = 0;

  audio.src = themes[key].audio;
  audio.volume = volume;
  audio.play();

  currentSound = key;
  isPlaying = true;

  document.body.style.backgroundImage = `url(${themes[key].background})`;

  updateButtons();
}

function handleVolumeChange(e) {
  volume = e.target.value;
  audio.volume = volume;
}

function renderButtons() {
  Object.keys(themes).forEach(key => {
    const button = document.createElement('button');
    button.style.backgroundImage = `url(${themes[key].background})`;

    const img = document.createElement('img');
    img.src = themes[key].icon;
    img.alt = key;
    console.log('img.src', img.src);
    console.log('img.alt', img.alt);

    button.appendChild(img);
    button.addEventListener('click', () => handlePlay(key));

    controls.appendChild(button);
  });
}

function updateButtons() {
  const buttons = controls.querySelectorAll('button');

  buttons.forEach((button, index) => {
    const key = Object.keys(themes)[index];
    const img = button.querySelector('img');
    img.src = currentSound === key && isPlaying ? pause : themes[key].icon;
  });
}

volumeInput.addEventListener('input', handleVolumeChange);

renderButtons();
