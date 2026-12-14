<script>
  import TalkArt from "./TalkArt.svelte";
  import { talks } from "../data/talks.js";
  import Icon from "./Icon.svelte";
  export let d;
  export let language;
</script>

<section class="section shell" id="talks" tabindex="-1" aria-labelledby="talks-title">
  <h2 id="talks-title">{d.sections.talks}</h2>
  <div class="talks-grid">
    {#each talks as talk}
      <article class="talk">
        <TalkArt migration={!!talk.speaker} />
        <p class="event"><Icon name="mic" size={17} />{talk.event[language]}</p>
        <h3><a href={talk.url}>{talk.title[language]}</a></h3>
        <p class="subtitle">{talk.subtitle[language]}</p>
        <div class="talk-actions">
          <span><Icon name={talk.speaker ? "external" : "play"} size={15} />
            {talk.speaker ? d.talkPage : d.video}
          </span>
          {#if talk.speaker}
            <a href={talk.speaker}>{d.speakerPage}</a>
          {/if}
        </div>
      </article>
    {/each}
  </div>
</section>
