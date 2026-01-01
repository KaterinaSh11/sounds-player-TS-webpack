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

interface Theme {
  audio: string;
  background: string;
  icon: string;
}

const themes: Record<string, Theme> = {
  rain: { audio: rainSound, background: rainBg, icon: cloudRain },
  summer: { audio: summerSound, background: summerBg, icon: sun },
  winter: { audio: winterSound, background: winterBg, icon: cloudSnow },
};

const audio = new Audio();
audio.loop = true;
let currentSound: string | null = null;
let isPlaying = false;
let volume = 0.5;

const controls = document.getElementById('controls') as HTMLDivElement;
const volumeInput = document.getElementById('volume') as HTMLInputElement;

function handlePlay(key: string): void {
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

function handleVolumeChange(e: Event): void {
  const target = e.target as HTMLInputElement;
  volume = parseFloat(target.value);
  audio.volume = volume;
}

function renderButtons(): void {
  Object.keys(themes).forEach(key => {
    const button = document.createElement('button');
    button.style.backgroundImage = `url(${themes[key].background})`;

    const img = document.createElement('img');
    img.src = themes[key].icon;
    img.alt = key;

    button.appendChild(img);
    button.addEventListener('click', () => handlePlay(key));

    controls.appendChild(button);
  });
}

function updateButtons(): void {
  const buttons = controls.querySelectorAll('button');

  buttons.forEach((button, index) => {
    const key = Object.keys(themes)[index];
    const img = button.querySelector('img') as HTMLImageElement;
    img.src = currentSound === key && isPlaying ? pause : themes[key].icon;
  });
}

volumeInput.addEventListener('input', handleVolumeChange);

renderButtons();
