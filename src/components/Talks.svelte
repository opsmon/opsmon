<script>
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
        <svg class="talk-art" viewBox="0 0 240 130" aria-hidden="true" fill="none" stroke="currentColor">
          {#if talk.speaker}
            {#each Array(15) as _, i}
              <path d={`M0 ${100+i*3} Q40 ${84+i*2} 85 ${99-i*3} T165 ${62+i*4} T253 ${12+i*6}`}/>
            {/each}
            <path stroke-dasharray="4 5" d="M74 64Q105 -6 177 40" />
            <circle cx="74" cy="64" r="4" fill="currentColor" />
            <circle cx="177" cy="40" r="4" fill="currentColor" />
          {:else}
            {#each Array(16) as _, i}
              <path d={`M0 65 C68 65 64 ${-70+i*11} 111 65 S165 ${-58+i*12} 246 65`}/>
            {/each}
          {/if}
        </svg>
        <p class="event"><Icon name="mic" size={17} />{talk.event[language]}</p>
        <h3><a href={talk.url}>{talk.title[language]}</a></h3>
        <p class="subtitle">{talk.subtitle[language]}</p>
        <div class="talk-actions">
          <span><Icon name={talk.speaker ? "external" : "play"} size={15} />
            {talk.speaker ? d.talkPage : d.watch + " " + talk.timestamp}
          </span>
          {#if talk.speaker}
            <a href={talk.speaker}>{d.speakerPage}</a>
          {/if}
        </div>
      </article>
    {/each}
  </div>
</section>
