<script>
  export let migration;
</script>

<svg class="talk-art" viewBox="0 0 240 130" aria-hidden="true" fill="none" stroke="currentColor">
  {#if migration}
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
