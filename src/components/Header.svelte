<script>
  import { onMount, tick } from "svelte";
  import Icon from "./Icon.svelte";
  export let d;
  export let language;
  export let theme;
  export let setLanguage;
  export let toggleTheme;
  export let openPalette;
  export let go;
  export let base;
  let menuOpen = false,
    menuButton,
    active = "top";
  const links = ["skills", "talks", "projects", "contact"];
  export function closeMenu() {
    menuOpen = false;
  }
  async function toggleMenu() {
    menuOpen = !menuOpen;
    if (menuOpen) {
      await tick();
      document.querySelector("#main-nav a")?.focus();
    }
  }
  function keydown(event) {
    if (event.key === "Escape" && menuOpen) {
      menuOpen = false;
      menuButton.focus();
    }
  }
  function navigate(event, id) {
    event.preventDefault();
    menuOpen = false;
    active = id;
    go(id);
  }
  onMount(() => {
    const sections = links.map(id => document.getElementById(id)).filter(Boolean);
    function updateActive() {
      const bottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const current = sections.filter(section => section.getBoundingClientRect().top <= 100).at(-1);
      // On tall screens multiple destinations can share the last scroll position.
      const target = sections.find(section => `#${section.id}` === location.hash &&
        section.getBoundingClientRect().top >= 0);
      active = bottom && sections.length ? target?.id || "contact" : current?.id || "top";
    }
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("hashchange", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("hashchange", updateActive);
    };
  });
</script>

<svelte:window on:keydown={keydown} />
<header class="site-header">
  <div class="shell header-inner">
    <a
      class="brand"
      href={base + "#top"}
      aria-label={"opsmon — " + d.brand.aria}
      aria-current={active === "top" ? "location" : undefined}
      on:click={(e) => navigate(e, "top")}
    >
      <svg class="brand-mark" width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
        <path class="crescent" d="M15 3a13 13 0 1 0 14 16A11 11 0 0 1 15 3Z" />
        <path class="spark" d="M23 2q.8 6.2 7 7-6.2.8-7 7-.8-6.2-7-7 6.2-.8 7-7" />
      </svg>
      opsmon
    </a>
    <nav id="main-nav" class:open={menuOpen} aria-label={d.nav.aria}>
      {#each links as id}<a
          href={base + "#" + id}
          aria-current={active === id ? "location" : undefined}
          on:click={(e) => navigate(e, id)}>{d.sections[id]}</a
        >{/each}
    </nav>
    <div class="header-controls">
      <button
        class="palette-trigger"
        on:click={openPalette}
        aria-label={d.palette}
        ><Icon name="search" /></button
      >
      <button
        class="language-button"
        aria-label={d.controls.language + " · " + language.toUpperCase()}
        on:click={() => setLanguage(language === "en" ? "ru" : "en")}
        >{language.toUpperCase()}</button
      >
      <button
        class="icon-button theme-switch"
        aria-label={d.controls.theme}
        title={theme === "dark" ? d.themeDark : d.themeLight}
        on:click={toggleTheme}
        ><Icon name={theme === "dark" ? "sun" : "moon"} /></button
      >
      <button
        class="menu-button"
        bind:this={menuButton}
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        aria-label={d.nav.menu}
        on:click={toggleMenu}
        ><Icon name={menuOpen ? "close" : "menu"} size={23} /></button
      >
    </div>
  </div>
</header>
