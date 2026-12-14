<script>
  import { profile } from "../data/profile.js";
  import Icon from "./Icon.svelte";
  export let d;
  export let copy;
  export let copyState;
</script>

<section class="section shell" id="contact" tabindex="-1" aria-labelledby="contact-title">
  <h2 id="contact-title">{d.sections.contact}</h2>
  <div class="contact-layout">
    <div class="contact-actions">
      <a class="email" href={"mailto:" + profile.email}>{profile.email}</a>
      <button class="icon-button" aria-label={d.copy} title={d.copy} on:click={copy}><Icon name="copy" /></button>
    </div>
    <div class="links">
      <a class="portfolio-link" href="https://opsmon.github.io/opsmon/">opsmon.github.io/opsmon</a>
      <a href={profile.github}>GitHub<Icon name="external" size={14} /></a>
      <a href={profile.linkedin}>LinkedIn<Icon name="external" size={14} /></a>
      <a href="https://habr.com/ru/users/opsmon/">Habr<Icon name="external" size={14} /></a>
    </div>
  </div>
  <p class="copy-feedback" role="status">
    {copyState === "success" ? d.copied : copyState === "failure" ? d.copyFailed : ""}
  </p>
</section>
