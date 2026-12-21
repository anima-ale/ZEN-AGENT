import { createVisi, type VisiStore } from "visi-react";

// Un solo ZEN per tutta l'app: ogni finestra/canvas lo guarda.
let store: VisiStore | null = null;

export function zenVisi(): VisiStore {
  if (!store) {
    store = createVisi({
      figure: "flame",
      restingMood: "calm",
      colours: { tint: "#e8b04b", turn: 20 },
    });
  }
  return store;
}

// Reazioni agli eventi veri di ZEN-AGENT.
export const zen = {
  idle: () => zenVisi().idle(),
  listen: () => zenVisi().listen(),
  think: () => {
    zenVisi().think();
    zenVisi().feel("curious");
  },
  work: () => {
    zenVisi().work();
    zenVisi().feel("warm");
  },
  ok: () => {
    zenVisi().accent("soft-nod");
    zenVisi().feel("delighted", { hold: 1 });
  },
  speak: () => {
    zenVisi().speak();
    zenVisi().feel("delighted", { hold: 3 });
  },
  err: () => {
    zenVisi().feel("startled", { hold: 2 });
  },
};
