// Settings that are deliberately NOT in the admin (/admin): getting one of these
// wrong breaks booking or search results without anything looking wrong on the
// page, so they are changed here, by a developer. Everything a visitor can read
// lives in the JSON files next to this one and is editable in the admin.

// Each apartment, in the order the homepage shows them. `slug` is the web
// address (/apartments/<slug>) and the name of its file in content/apartments/.
// `widgetId` is that apartment's own MyTourist calendar code: each code is
// scoped in MyTourist to one apartment, so a guest can only book the apartment
// whose page they are on. Only change one if MyTourist issues a new code.
export const apartmentCalendars = [
  { slug: "cactus", widgetId: "07099-13922-64511" },
  { slug: "ocean", widgetId: "07099-68745-78577" },
  { slug: "flamingo", widgetId: "07099-99651-72848" },
] as const;

// Language of the month names and buttons inside the MyTourist calendars.
// "en" or "nl".
export const calendarLanguage = "en";

// The title in the browser tab and in Google results, and the Google snippet.
export const searchTitle = "Casa Hilltop Breeze — Vacation apartments in Curaçao";
export const searchDescription =
  "Affordable luxury in a tropical hideaway — three private apartments, a shared pool and the quiet of the hilltop. Between Jan Thiel and Mambo Beach, Curaçao.";
