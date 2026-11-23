<script>
  import { MAX_COINS } from './geometry.js';

  let {
    count = $bindable(),
    speed = $bindable(),
    playing,
    onToggle,
    onReset,
  } = $props();

  const speeds = [
    { value: 0.5, label: 'ゆっくり' },
    { value: 1, label: 'ふつう' },
    { value: 2, label: 'はやい' },
  ];
</script>

<div class="controls">
  <div>
    <div class="label" id="count-label">内側のコインの枚数</div>
    <div class="stepper" role="group" aria-labelledby="count-label">
      <button type="button" aria-label="1枚へらす" disabled={count <= 1} onclick={() => count--}>−</button>
      <output aria-live="polite">{count} 枚</output>
      <button type="button" aria-label="1枚ふやす" disabled={count >= MAX_COINS} onclick={() => count++}>＋</button>
    </div>
  </div>

  <div>
    <div class="label" id="speed-label">速さ</div>
    <div class="seg" role="radiogroup" aria-labelledby="speed-label">
      {#each speeds as s (s.value)}
        <button type="button" role="radio" aria-checked={speed === s.value} onclick={() => (speed = s.value)}>
          {s.label}
        </button>
      {/each}
    </div>
  </div>

  <div class="actions">
    <button type="button" onclick={onToggle}>{playing ? '一時停止' : '再生'}</button>
    <button type="button" onclick={onReset}>リセット</button>
  </div>
</div>

<style>
  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 16px 20px;
    margin: 18px 0 8px;
  }
  .label {
    font-weight: 700;
    margin-bottom: 6px;
  }
  .stepper {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .stepper button {
    width: 44px;
    height: 44px;
    padding: 0;
    font-size: 24px;
    line-height: 1;
    border-radius: 50%;
  }
  .stepper button:disabled {
    opacity: 0.3;
    cursor: default;
  }
  output {
    font-family: var(--hand);
    font-size: 28px;
    font-weight: 600;
    color: var(--pencil);
    min-width: 3.2em;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .seg {
    display: flex;
  }
  .seg button {
    border-radius: 0;
    margin-left: -1.5px;
    padding: 8px 13px;
  }
  .seg button:first-child {
    border-radius: 4px 0 0 4px;
    margin-left: 0;
  }
  .seg button:last-child {
    border-radius: 0 4px 4px 0;
  }
  .seg button[aria-checked='true'] {
    background: var(--ink);
    color: var(--paper);
  }
  .actions {
    display: flex;
    gap: 8px;
  }
  .actions button {
    height: 44px;
    padding: 0 12px;
  }
</style>
