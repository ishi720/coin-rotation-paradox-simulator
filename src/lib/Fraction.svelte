<script>
  /** Stacked fraction: numerator over denominator. */
  let { num, den } = $props();
</script>

<span class="fr"><span>{num}</span><span>{den}</span></span>

<style>
  .fr {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    line-height: 1.15;
    margin: 0 0.15em;
    font-size: 0.9em;
  }
  .fr > span:first-child {
    border-bottom: 1.5px solid currentColor;
    padding: 0 0.25em 0.08em;
  }
  .fr > span:last-child {
    padding-top: 0.08em;
  }
</style>
