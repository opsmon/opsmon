<script>
  import { skills } from "../data/skills.js";
  import Icon from "./Icon.svelte";
  export let d;
  export let language;
  let expanded = false;
</script>

<section class="section shell" id="skills" tabindex="-1" aria-labelledby="skills-title">
  <div class="section-heading">
    <h2 id="skills-title">{d.sections.skills}</h2>
    <button class="more" aria-expanded={expanded} aria-controls="tools" on:click={() => (expanded = !expanded)}>
      {expanded ? d.less : d.more}<Icon name="chevron" size={16} />
    </button>
  </div>
  <div class="stack" id="tools">
    {#each skills as skill}
      <div>
        <h3><Icon name={skill.id} size={22} />{skill.title[language]}</h3>
        <ul>
          {#each expanded ? [...skill.tools, ...skill.more] : skill.tools as tool}
            <li>{tool}</li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>
</section>
