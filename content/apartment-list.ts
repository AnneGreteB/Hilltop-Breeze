// The three apartments, each from its own file in content/apartments/ (one admin
// entry per apartment), joined with its web address and calendar code from
// developer.ts. Adding an apartment means a new JSON file, a line here, a line
// in developer.ts and a new entry in public/admin/config.yml.
import cactus from "./apartments/cactus.json";
import ocean from "./apartments/ocean.json";
import flamingo from "./apartments/flamingo.json";
import { apartmentCalendars } from "./developer";

const content = { cactus, ocean, flamingo };

export const apartments = apartmentCalendars.map(({ slug, widgetId }) => ({
  slug,
  widgetId,
  ...content[slug],
}));
