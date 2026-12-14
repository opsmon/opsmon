<script>
  import Wordmark from "../../Wordmark.svelte";
  import TalkArt from "../../../src/components/TalkArt.svelte";
  import tokens from "../../tokens.json";
  import { posts } from "./posts.js";
  let message = "";
  let selected;
  async function copy(post) {
    selected = post;
    try {
      await navigator.clipboard.writeText(post.text);
      message = "Скопировано";
    } catch {
      message = "Выделите текст и скопируйте вручную";
    }
  }
</script>

<svelte:head><title>Telegram · opsmon</title></svelte:head>
<main class="shell">
  <h1>Telegram</h1>
  {#each posts as post}
    {@const size = tokens.formats[post.format]}
    <section class="section">
      <div class="frame" style:--w={size.width + 'px'} style:--safe={size.safe / size.width * 100 + 'cqw'} style:--ratio={size.width + ' / ' + size.height}>
        <article class={'artwork night ' + post.format} id={post.id}>
          <header><Wordmark /><span>{post.label}</span></header>
          <h2>{post.title}</h2>
          <p>{post.caption}</p>
          <TalkArt migration={post.id !== "offer"} />
        </article>
      </div>
      <div class="copy">
        <p>{post.text}</p>
        <div class="actions">
          <button class="button secondary" on:click={() => copy(post)}>Скопировать текст</button>
          <span role="status">{selected === post ? message : ""}</span>
        </div>
      </div>
    </section>
  {/each}
</main>

<style>
  main { padding: 36px 0; }
  h1 { font-size: clamp(42px, 6vw, 70px); }
  .section { display: grid; grid-template-columns: 1fr 1fr; gap: 5%; align-items: start; border-top: 1px solid var(--border); border-bottom: 0; }
  .frame { outline: 1px solid var(--border); }
  header { display: flex; justify-content: space-between; align-items: center; font-size: 2.7cqw; }
  .artwork :global(.brand) { font-size: 3.5cqw; }
  h2 { font-size: 8.1cqw; max-width: 99%; margin-top: -16cqw; }
  .cover h2 { font-size: 6.9cqw; margin-top: -4cqw; }
  .artwork p { font-size: 2.7cqw; color: var(--muted); }
  .card :global(.talk-art) { width: 84%; right: -30%; bottom: -1%; }
  .card { background-position: 40% center; }
  .copy { overflow-wrap: anywhere; }
  .copy p { white-space: pre-line; }
  .actions { flex-wrap: wrap; }
  @media (max-width: 850px) {
    .section { grid-template-columns: 1fr; gap: 26px; }
  }
  @media print {
    .section, .frame { display: block; }
    .copy, h1 { display: none; }
    .frame { width: var(--w); outline: none; }
  }
</style>
