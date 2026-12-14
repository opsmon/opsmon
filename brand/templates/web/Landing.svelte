<script>
  import Wordmark from "../../Wordmark.svelte";
  import Icon from "../../../src/components/Icon.svelte";
  import avatar from "../../../public/assets/avatar.jpg";
  import { page } from "./content.js";
  let checked = [];
</script>

<svelte:head><title>{page.title} · opsmon</title></svelte:head>
<header class="site-header" id="top">
  <div class="shell header-inner">
    <a href="#top" aria-label="opsmon, к началу"><Wordmark /></a>
    <a class="source" href="#case">Кейс из доклада <Icon name="mic" size={17} /></a>
  </div>
</header>
<main>
  <section class="hero">
    <div class="shell hero-inner">
      <div class="stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><span class="meteor"></span></div>
      <div class="hero-copy">
        <p class="role">{page.topic}</p>
        <h1>{page.title}</h1>
        <p class="hero-lead">{page.lead}</p>
        <div class="actions">
          <a class="button primary" href="#guide">{page.action} <Icon name="metrics" /></a>
        </div>
      </div>
      <div class="portrait"><img src={avatar} width="460" height="460" alt="" /></div>
    </div>
  </section>
  <section class="shell section">
    <h2>{page.benefit}</h2>
    <div class="stack">
      {#each page.risks as [icon, heading, description]}
        <div><h3><Icon name={icon} />{heading}</h3><p>{description}</p></div>
      {/each}
    </div>
  </section>
  <section class="shell section split" id="guide">
    <div><h2>{page.guide}</h2><p>{page.instructions}</p></div>
    <div>
      {#each page.steps as step, i}
        <label><input type="checkbox" bind:group={checked} value={i} />{step}</label>
      {/each}
      <div class="progress">
        <p role="status">{checked.length === page.steps.length ? page.done : 'Проверено ' + checked.length + ' из ' + page.steps.length}</p>
        <button disabled={!checked.length} on:click={() => checked = []}>Сбросить</button>
      </div>
    </div>
  </section>
  <section class="shell section split" id="case">
    <div><h2>{page.proof.title}</h2><p><a class="source" href={page.proof.url}>{page.proof.label} <Icon name="external" size={16} /></a></p></div>
    <div><p>{page.proof.text}</p><a class="detail" href={page.proof.detail}>Открыть слайды с разбором <Icon name="external" size={16} /></a></div>
  </section>
  <section class="shell section">
    <h2>{page.contact}</h2>
    <div class="contact-layout">
      <p>{page.invitation}</p>
      <a class="button primary" href={'mailto:' + page.email}>{page.email} <Icon name="mail" size={17} /></a>
    </div>
  </section>
</main>
<footer class="shell site-footer"><Wordmark /><a href="#top">К началу ↑</a></footer>

<style>
  h1 { font-size: clamp(40px, 5.1vw, 70px); }
  h1, h2 { text-wrap: balance; overflow-wrap: anywhere; }
  .source, .detail, .progress, label { display: flex; align-items: center; gap: 10px; }
  .split { display: grid; grid-template-columns: 40% 1fr; gap: 8%; }
  .stack p, .split p, .contact-layout p { color: var(--muted); max-width: 52ch; }
  h2 + p, .progress, .detail { margin-top: 20px; }
  .detail, button { text-decoration: underline; text-underline-offset: 4px; }
  label { align-items: start; cursor: pointer; padding: 16px 0; border-bottom: 1px solid var(--border); }
  label:first-child { padding-top: 0; }
  input { flex: none; width: 19px; height: 19px; accent-color: var(--text); margin: 3px 4px 0 0; }
  .progress { justify-content: space-between; font-size: 15px; }
  button { min-height: 44px; }
  button:disabled { color: var(--muted); text-decoration: none; cursor: default; }
  @media (max-width: 740px) {
    .split { grid-template-columns: 1fr; gap: 24px; }
    .role { justify-content: center; }
    h1 { font-size: clamp(34px, 9vw, 54px); }
    .source { font-size: 14px; gap: 5px; }
  }
</style>
