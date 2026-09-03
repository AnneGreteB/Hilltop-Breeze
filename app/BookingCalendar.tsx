import booking from "@/content/booking.json";

// The MyTourist widget is driven entirely by attributes on an empty div: their
// script looks for [widget] on DOMContentLoaded, fetches the availability for
// that id and renders the calendar into it. It exposes no init function, so the
// div has to be in the served HTML before the script runs — see the
// beforeInteractive <Script> in layout.tsx.
//
// The markup is written as raw HTML for two reasons: the attribute names are
// not valid React DOM props, and it keeps the subtree opaque to React so the
// widget can own everything inside it.
const widgetId = booking.widgetId.replace(/[^A-Za-z0-9-]/g, "");
const language = booking.language.replace(/[^a-z]/g, "").slice(0, 2) || "en";

export default function BookingCalendar() {
  return (
    <div
      className="booking-widget"
      dangerouslySetInnerHTML={{
        __html: `<div widget="${widgetId}" language="${language}" autosubmit="true"></div>`,
      }}
    />
  );
}
