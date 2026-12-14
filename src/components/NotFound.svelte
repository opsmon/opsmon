<script>
  export let d;
  export let base;
</script>

<main class="shell not-found" id="top" tabindex="-1">
  <p class="eyebrow">HTTP / 404</p>
  <h1>{d.notFoundTitle}</h1>
  <p>{d.notFoundText}</p>
  <a class="button primary" href={base + window.location.search}
    >{d.home}<span aria-hidden="true">↗</span></a
  >
</main>
