<script>
  import Wordmark from "../../Wordmark.svelte";
  import TalkArt from "../../../src/components/TalkArt.svelte";
  import tokens from "../../tokens.json";
  import { example } from "./example.js";
  import { template } from "./template.js";

  export let blank;
  const { width, height, safe } = tokens.formats.slide;
  const slides = blank ? template : example;
  let index = 0;

  function go(i) {
    index = Math.min(slides.length - 1, Math.max(0, i));
  }
  function keydown(event) {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.key === "ArrowRight") go(index + 1);
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "Home") go(0);
    if (event.key === "End") go(slides.length - 1);
  }
  function percentage(items, value) {
    return 100 * value / Math.max(1, ...items.map(item => item[1]));
  }
</script>

<svelte:window on:keydown={keydown} />
<svelte:head><title>{blank ? "Шаблон презентации" : slides[0].title} · opsmon</title></svelte:head>

<main class="deck">
  <div class="frame" style:--ratio={width + ' / ' + height} style:--safe={safe / width * 100 + 'cqw'}>
    {#each slides as slide, i}
      {@const type = slide.type}
      <article class={'artwork ' + type} class:active={index === i}
        class:night={type === 'cover' || type === 'cta'}
        class:paper={type === 'thesis' || type === 'case'}>
        <header><Wordmark /><span>{String(i + 1).padStart(2, "0")}</span></header>
        <div class="content">
          <h2 class:long={slide.title.length > 42}>{slide.title}</h2>
          {#if type === "chart"}
            <p class="unit">{slide.unit}</p>
            {#each slide.items as [label, value], n}
              <div class="bar">
                {label}
                <div style:width={percentage(slide.items, value) + '%'} style:background={'var(--series-' + n + ')'}></div>
                <strong>{value ?? "…"}</strong>
              </div>
            {/each}
          {:else if slide.items}
            <div class="items">
              {#each slide.items as [head, line]}
                <div class="item"><h3>{head}</h3><p>{line}</p></div>
              {/each}
            </div>
          {/if}
          {#if slide.text}<p class="summary">{slide.text}</p>{/if}
          {#if slide.action}
            {#if slide.url}<a href={slide.url}>{slide.action}</a>{:else}{slide.action}{/if}
          {/if}
        </div>
        {#if type === "cover" || type === "cta"}<TalkArt migration={type === "cover"} />{/if}
        {#if slide.source}
          <footer>{#if slide.url}<a href={slide.url}>{slide.source}</a>{:else}{slide.source}{/if}</footer>
        {/if}
      </article>
    {/each}
  </div>
  <nav aria-label="Слайды">
    <button disabled={index === 0} on:click={() => go(index - 1)}>← Назад</button>
    <span aria-live="polite">{index + 1} / {slides.length}</span>
    <button disabled={index === slides.length - 1} on:click={() => go(index + 1)}>Далее →</button>
  </nav>
</main>

<style>
  .deck { display: grid; min-height: 100dvh; place-content: center; background: black; }
  .frame { width: min(100vw, (100dvh - 54px) * 16 / 9); }
  .artwork { display: none; font-size: 2.5cqw; line-height: 1.35; letter-spacing: -.02em; }
  .active { display: flex; }
  .paper { color: var(--ink); background: var(--paper); --muted: var(--shade); --border: var(--line); }
  header, nav { display: flex; align-items: center; justify-content: space-between; }
  header { font-size: 1.65cqw; font-variant-numeric: tabular-nums; }
  header > span, footer, p { color: var(--muted); }
  .content { margin-block: auto; }
  h2 { font-size: 4.6cqw; }
  .cover h2, .cta h2 { font-size: 6.1cqw; max-width: 66%; }
  .cover .content, .cta .content { margin-top: 6cqw; }
  .thesis h2 { font-size: 7cqw; }
  .cover h2.long, .cta h2.long, .thesis h2.long { font-size: 4.7cqw; max-width: 75%; }
  .summary { margin-top: 2.6cqw; max-width: 75%; }
  .cover .summary { font-size: 2.2cqw; }
  .cta .summary { max-width: 57%; }
  .cta a { display: inline-block; margin-top: 3cqw; font-size: 3cqw; }
  .items { margin-top: 5cqw; display: flex; gap: 6cqw; }
  .item { flex: 1; position: relative; }
  .item h3 { font-size: 3.1cqw; margin-bottom: 1.5cqw; letter-spacing: -.04em; }
  .compare .item { border-top: .14cqw solid var(--border); padding-top: 2cqw; }
  .flow .item:not(:last-child)::after { content: "→"; position: absolute; top: -.6cqw; right: -3.4cqw; font-size: 3cqw; }
  .case .items { display: grid; margin-top: 3cqw; gap: 0; }
  .case .item { display: grid; grid-template-columns: 22% 1fr; border-top: .1cqw solid var(--border); padding: 1.4cqw 0; }
  .case h3 { font-size: 2.4cqw; margin: 0; line-height: 1.35; }
  .case p { font-size: 2.25cqw; }
  .bar { display: grid; grid-template-columns: 17% 1fr 9%; align-items: center; gap: 2cqw; margin-top: 1.1cqw; }
  .bar div { height: 2.3cqw; }
  .unit { margin-block: 2.4cqw; font-size: 2cqw; }
  .chart .summary { max-width: 92%; font-size: 2.3cqw; }
  footer { font-size: 1.6cqw; }
  nav { height: 54px; width: min(360px, 100%); margin-inline: auto; font-size: 15px; }
  button { padding: 12px 16px; }
  button:disabled { color: var(--muted); cursor: default; }
  @page { size: 1600px 900px; margin: 0; }
  @media print {
    .deck { display: block; }
    .frame { width: 1600px; }
    .artwork { display: flex; height: 900px; break-inside: avoid; }
    .artwork + .artwork { break-before: page; }
    nav { display: none; }
  }
</style>
