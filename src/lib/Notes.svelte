<script>
  import Fraction from './Fraction.svelte';
  import Rotations from './Rotations.svelte';
  import { MAX_COINS, dentsOf, rotationsOf } from './geometry.js';

  let { n } = $props();
  const all = Array.from({ length: MAX_COINS }, (_, i) => i + 1);
</script>

<section class="notes">
  <h2>計算式</h2>
  <p class="answer">
    内側のコインが{n}枚なら <Rotations {n} /> 回転（およそ {rotationsOf(n).toFixed(2)}）
  </p>

  <div class="formula">
    <span>回転数</span><span>＝</span><span>2 ＋ <Fraction num="くぼみの数" den="3" /></span>
    <span></span><span>＝</span><span>2 ＋ <Fraction num={dentsOf(n)} den="3" /> ＝ <Rotations {n} /></span>
  </div>

  <div class="tblwrap">
    <table>
      <tbody>
        <tr>
          <th>内側のコインの枚数</th>
          {#each all as k (k)}<th class:cur={k === n}>{k}</th>{/each}
        </tr>
        <tr>
          <th>くぼみの数</th>
          {#each all as k (k)}<td class:cur={k === n}>{dentsOf(k)}</td>{/each}
        </tr>
        <tr>
          <th>回転</th>
          {#each all as k (k)}<td class:cur={k === n}><Rotations n={k} /></td>{/each}
        </tr>
      </tbody>
    </table>
  </div>
</section>

<style>
  .notes {
    margin-top: 28px;
    background: #fff;
    border: 1px solid var(--ink);
    border-radius: 2px;
    padding: 20px 22px 22px;
  }
  h2 {
    font-family: var(--hand);
    font-weight: 600;
    font-size: 21px;
    margin: 0 0 8px;
  }
  p {
    margin: 0 0 10px;
    max-width: 38em;
  }
  .answer {
    font-family: var(--hand);
    color: var(--pencil);
    font-size: 20px;
    font-weight: 600;
  }
  .formula {
    display: grid;
    grid-template-columns: auto auto 1fr;
    column-gap: 0.6em;
    row-gap: 0.5em;
    align-items: center;
    font-family: var(--hand);
    font-size: 19px;
    line-height: 1.8;
    margin: 6px 0 2px;
  }
  .tblwrap {
    overflow-x: auto;
  }
  table {
    border-collapse: collapse;
    margin-top: 14px;
    font-variant-numeric: tabular-nums;
    background: #fff;
  }
  th,
  td {
    padding: 4px 7px;
    text-align: center;
    border: 1px solid var(--ink);
    font-weight: 400;
    min-width: 34px;
  }
  th {
    font-size: 13px;
    color: var(--soft);
    white-space: nowrap;
  }
  td {
    font-family: var(--hand);
    font-size: 17px;
  }
  td :global(.fr) {
    font-size: 0.85em;
  }
  .cur {
    color: var(--pencil);
    font-weight: 600;
  }
  td.cur {
    box-shadow: inset 0 0 0 2px var(--pencil);
  }
</style>
