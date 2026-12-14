<script>
  export let name;
  export let size = 20;
  const paths = {
    models: "M12 3 21 8v8l-9 5-9-5V8z M3 8l9 5 9-5 M12 13v8 M7.5 5.5l9 5v5",
    pipeline: "M2 4h6v6H2z M16 14h6v6h-6z M8 7h6a3 3 0 0 1 3 3v1 M7 13v1a3 3 0 0 0 3 3h6",
    platform: "m2 7 10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
    git: "M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M8 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M21 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M5.5 7.5v9 M18.5 7.5c0 8-13 2-13 9",
    metrics: "M1 12h5l4-9 4 18 4-9h5",
    database: "M21 6c0 4.7-18 4.7-18 0s18-4.7 18 0v12c0 4.7-18 4.7-18 0V6 M3 12c0 4.7 18 4.7 18 0",
    search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z M15 15l6 6",
    sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0z M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5",
    moon: "M21 14A9.3 9.3 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z",
    menu: "M3 8h18M3 16h18",
    close: "m5 5 14 14M5 19 19 5",
    external: "M5 19 19 5 M6 5h13v13",
    down: "M12 3v18m-7-7 7 7 7-7",
    network: "M9 3h6v6H9z M12 9v4M5 17v-4h14v4 M2 17h6v5H2z M16 17h6v5h-6z",
    security: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6z M8 12l3 3 5-6",
    cloud: "M6 19a5 5 0 0 1 0-10 7 7 0 0 1 13.6 1.5A4.3 4.3 0 0 1 18 19Z",
    mail: "M2 5h20v14H2z M2 6l10 7 10-7",
    download: "M12 3v13m-5-5 5 5 5-5 M3 16v5h18v-5",
    mic: "M9 5a3 3 0 1 1 6 0v6a3 3 0 0 1-6 0z M5 10v1a7 7 0 0 0 14 0v-1 M12 18v4 M9 22h6",
    play: "M6 3v18l14-9z",
    copy: "M9 9h12v12H9z M15 6V3H3v12h3",
  };
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d={paths[name]} />
</svg>
