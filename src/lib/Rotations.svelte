<script>
  import Fraction from './Fraction.svelte';
  import { rotationsFraction } from './geometry.js';

  /** Rotations for n inner coins, as a whole number or a stacked fraction. */
  let { n } = $props();
  let f = $derived(rotationsFraction(n));
</script>

{#if 'whole' in f}{f.whole}{:else}<Fraction num={f.num} den={f.den} />{/if}
