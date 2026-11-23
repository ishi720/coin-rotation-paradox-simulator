import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
import { coinIcon } from './lib/renderer.js';
import goldUrl from './assets/bird-gold.webp';

const app = mount(App, { target: document.getElementById('app') });

// favicon: the same gold coin that rolls on the page
const bird = new Image();
bird.onload = () => {
  const link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/png';
  link.href = coinIcon(bird, 64);
  document.head.appendChild(link);
};
bird.src = goldUrl;

export default app;
