import type { ScoreStore } from "./types";

/** Replace this object with a database-backed store when persistence exists. */
export const scoreStore: ScoreStore = {
  async save() {
    return { stored: false };
  },
};
