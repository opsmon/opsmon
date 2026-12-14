<script>
  import { profile } from "../data/profile.js";
  import Icon from "./Icon.svelte";
  export let d;
  export let language;
</script>

<section class="hero" id="about" tabindex="-1" aria-labelledby="hero-title">
  <div class="shell hero-inner">
    <div class="stars" aria-hidden="true">
      <i></i><i></i><i></i><i></i><i></i>
      <span class="meteor"></span>
    </div>
    <div class="hero-copy">
      <div class="byline">
        <span class="role">{d.role}</span>
        <span>{d.experience}</span>
      </div>
      <h1 id="hero-title">{d.name}</h1>
      <p class="hero-lead" id="experience">{d.intro}</p>
      <div class="actions">
        <a class="button primary" href="#contact">{d.connect}<Icon name="mail" size={18} /></a>
        <a class="button secondary" href={profile.pdf[language]} download>{d.pdf}<Icon name="download" size={17} /></a>
      </div>
      <a class="hero-github" href={profile.github}>GitHub<Icon name="external" size={14} /></a>
    </div>
    <div class="portrait">
      <img src={profile.avatar} width="460" height="460" fetchpriority="high" alt={d.avatarAlt} />
    </div>
  </div>
</section>
