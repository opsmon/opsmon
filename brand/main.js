import { mount } from "svelte";
import "../src/styles/tokens.css";
import "../src/styles/global.css";
import "../src/styles/motion.css";
import "./kit.css";
import tokens from "./tokens.json";
import Landing from "./templates/web/Landing.svelte";
import Deck from "./templates/presentation/Deck.svelte";
import Gallery from "./templates/telegram/Gallery.svelte";

const view = new URLSearchParams(location.search).get("view");
const { colors, typography } = tokens;
const root = document.documentElement.style;
for (const [name, value] of Object.entries(colors.dark.chart)) {
  root.setProperty("--series-" + name, value);
}
root.setProperty("--display-weight", typography.h1.weight);
root.setProperty("--tracking", typography.h1.trackingEm + "em");

root.setProperty("--paper", colors.light.bg);
root.setProperty("--ink", colors.light.text);
root.setProperty("--shade", colors.light.muted);
root.setProperty("--line", colors.light.border);
const component = view === "deck" || view === "blank"
  ? Deck
  : view === "telegram" ? Gallery : Landing;
mount(component, { target: document.querySelector("#app"), props: { blank: view === "blank" } });
