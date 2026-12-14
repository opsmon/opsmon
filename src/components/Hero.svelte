<script>
  import { profile } from "../data/profile.js";
  import Icon from "./Icon.svelte";
  export let d;
</script>

<section class="hero" id="about" tabindex="-1" aria-labelledby="hero-title">
  <div class="shell hero-inner">
    <div class="hero-copy">
      <p class="role">{d.role}</p>
      <h1 id="hero-title">{d.name}</h1>
      <p class="hero-lead" id="experience">{d.intro}</p>
      <div class="actions">
        <a class="button primary" href="#projects">{d.sections.projects}<Icon name="down" size={17} /></a>
        <a class="button secondary" href={profile.github}>GitHub<Icon name="external" size={16} /></a>
      </div>
    </div>
    <div class="portrait">
      <img src={profile.avatar} width="460" height="460" fetchpriority="high" alt={d.avatarAlt} />
    </div>
  </div>
</section>
