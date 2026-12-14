import { talks } from "../src/data/talks.js";
import { profile } from "../src/data/profile.js";

export const talk = talks.find(item => item.speaker);
export const slides = "https://squidex.jugru.team/api/assets/srm/ede7ff08-82de-4363-965e-278bc7602d5b/nomads-progressive.pdf";
export const email = profile.email;
