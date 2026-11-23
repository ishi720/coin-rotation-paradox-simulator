<script>
  import { onMount } from 'svelte';
  import Controls from './lib/Controls.svelte';
  import CoinStage from './lib/CoinStage.svelte';
  import Notes from './lib/Notes.svelte';
  import { R_COIN, TAU, buildLayout } from './lib/geometry.js';

  // how fast the coin's center moves at "ふつう", in coin circumferences per second
  const BASE_SPEED = 0.35;

  let count = $state(1);
  let speed = $state(1);
  // stopped when the page opens; starts on 再生
  let playing = $state(false);
  let distance = $state(0);

  let layout = $derived(buildLayout(count));

  // changing the number of inner coins starts the lap over
  $effect.pre(() => {
    layout;
    distance = 0;
  });

  function toggle() {
    // after a finished lap, play starts again from the beginning
    if (!playing && distance >= layout.length) distance = 0;
    playing = !playing;
  }

  function reset() {
    distance = 0;
    playing = false;
  }

  onMount(() => {
    let last = null;
    let frame;
    const tick = (t) => {
      const dt = last == null ? 0 : Math.min(0.05, (t - last) / 1000);
      last = t;
      if (playing) {
        distance += dt * speed * TAU * R_COIN * BASE_SPEED;
        // back at the start: stop there and keep the full-lap count on screen
        if (distance >= layout.length) {
          distance = layout.length;
          playing = false;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  });
</script>

<main>
  <h1>コイン回転のパラドックス シミュレーター</h1>
  <p class="sub">コインを増やしたら、何回転する？</p>

  <Controls bind:count bind:speed {playing} onToggle={toggle} onReset={reset} />
  <CoinStage {layout} {distance} />
  <Notes n={count} />
</main>

<style>
  main {
    max-width: 780px;
    margin: 0 auto;
    padding: 40px 20px 60px;
  }
  h1 {
    font-family: var(--hand);
    font-weight: 600;
    font-size: 30px;
    line-height: 1.35;
    margin: 0 0 6px;
  }
  .sub {
    font-family: var(--hand);
    margin: 0 0 8px;
    color: var(--soft);
    font-size: 18px;
  }
  @media (max-width: 520px) {
    h1 {
      font-size: 24px;
    }
  }
</style>
