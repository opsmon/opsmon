<script>
  import { skills } from "../data/skills.js";
  import Icon from "./Icon.svelte";
  export let d;
  export let language;
</script>

<section class="section shell" id="skills" tabindex="-1" aria-labelledby="skills-title">
  <h2 id="skills-title">{d.sections.skills}</h2>
  <div class="stack">
    {#each skills as skill}
      <div>
        <h3><Icon name={skill.id} size={22} />{skill.title[language]}</h3>
        <ul>
          {#each skill.tools as tool}
            <li>{tool}</li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>
</section>
