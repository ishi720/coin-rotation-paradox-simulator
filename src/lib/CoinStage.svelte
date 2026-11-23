<script>
  import { onMount } from 'svelte';
  import { drawFrame } from './renderer.js';
  import { R_COIN, TAU } from './geometry.js';
  import goldUrl from '../assets/bird-gold.webp';
  import silverUrl from '../assets/bird-silver.webp';

  let { layout, distance } = $props();

  let canvas;
  let ctx = $state(null);
  let images = $state({ gold: null, silver: null, loaded: 0 });

  let rotations = $derived(distance / (TAU * R_COIN));
  let laps = $derived(distance / layout.length);

  onMount(() => {
    ctx = canvas.getContext('2d');
    const load = (src) => {
      const img = new Image();
      img.onload = () => images.loaded++;
      img.src = src;
      return img;
    };
    images.gold = load(goldUrl);
    images.silver = load(silverUrl);
  });

  $effect(() => {
    images.loaded; // redraw once the pictures arrive
    if (ctx) drawFrame(ctx, images, layout, distance);
  });
</script>

<div class="stage">
  <canvas bind:this={canvas} width="900" height="900" aria-label="転がるコインが内側のコインのまわりを回るアニメーション"></canvas>
  <div class="count">
    <div class="big">{rotations.toFixed(2)}<small>回転</small></div>
    <div class="lap">{laps.toFixed(2)} 周</div>
  </div>
</div>
<p class="caption">
  <span>銀色＝内側のコイン（動かない）</span>
  <span>金色＝転がるコイン</span>
  <span>赤の点線＝転がるコインの中心が通る道</span>
  <span>赤い●＝くぼみ</span>
</p>

<style>
  .stage {
    position: relative;
    margin: 0 -10px;
  }
  canvas {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
  }
  .count {
    position: absolute;
    left: 10px;
    top: 4px;
    pointer-events: none;
    font-family: var(--hand);
    color: var(--pencil);
    line-height: 1.1;
  }
  .big {
    font-size: 44px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .big small {
    font-size: 20px;
    margin-left: 4px;
  }
  .lap {
    font-size: 20px;
    color: var(--ink);
    margin-top: 2px;
    font-variant-numeric: tabular-nums;
  }
  .caption {
    font-family: var(--hand);
    color: var(--soft);
    font-size: 14px;
    margin: -4px 0 0;
  }
  .caption span {
    white-space: nowrap;
    margin-right: 1.2em;
  }
  @media (max-width: 520px) {
    .big {
      font-size: 32px;
    }
  }
</style>
