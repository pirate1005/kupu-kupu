import { butterfliesBackground } from 'https://unpkg.com/threejs-toys@0.0.7/build/threejs-toys.module.cdn.min.js';

window.addEventListener('load', () => {
  butterfliesBackground({
    el: document.getElementById('app'),
    eventsEl: document.body,
    gpgpuSize: 32,
    background: 0x000000,
    material: 'basic',
    materialParams: { transparent: true, alphaTest: 0.5 },
    texture: 'https://assets.codepen.io/33787/butterflies.png',
    textureCount: 4,
    wingsSpeed: 0.75,
    attractionRadius1: 100,
    attractionRadius2: 150,
    maxVelocity: 0.1
  });
});
