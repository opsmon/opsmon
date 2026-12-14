<script>
  import { projects } from "../data/projects.js";
  import { contributions } from "../data/contributions.js";
  import Icon from "./Icon.svelte";
  export let d;
  export let language;
</script>

<section class="section shell" id="projects" tabindex="-1" aria-labelledby="projects-title">
  <h2 id="projects-title">{d.sections.projects}</h2>
  {#each projects as project}
    <article class="project">
      <h3><a href={project.demo}>{project.title}<Icon name="external" size={15} /></a></h3>
      <p>{project.description[language]}</p>
      <a class="source" href={project.github} aria-label={'GitHub · ' + project.title}>GitHub<Icon name="external" size={14} /></a>
    </article>
  {/each}
  <div id="contributions" tabindex="-1">
    <h3>{d.sections.contributions}</h3>
    <div class="links">
      {#each contributions as item}
        <a href={item.url}>{item.title}<Icon name="external" size={14} /></a>
      {/each}
    </div>
  </div>
</section>
