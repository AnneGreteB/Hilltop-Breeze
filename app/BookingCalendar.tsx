import { calendarLanguage } from "@/content/developer";

// The MyTourist widget is driven entirely by attributes on an empty div: their
// script looks for [widget] on DOMContentLoaded, fetches the availability for
// that id and renders the calendar into it. Each apartment has its own widget
// id, scoped in MyTourist to that one room type, so a guest can only book the
// apartment whose page they are on.
//
// The script exposes no init function, so the div has to be in the served HTML
// before the script runs. It is therefore a plain deferred tag rendered next to
// the div, not next/script: that only runs after hydration, by which point
// DOMContentLoaded has been and gone and the calendar never renders. For the
// same reason, links to a page with a calendar must be plain <a>, never
// next/link: client-side navigation never fires DOMContentLoaded.
//
// The markup is written as raw HTML for two reasons: the attribute names are
// not valid React DOM props, and it keeps the subtree opaque to React so the
// widget can own everything inside it.
const bookingStyles = "https://cdn.mytourist.cloud/theme/libs/widgets/vanilla/core.css";
const bookingScript = "https://cdn.mytourist.cloud/theme/libs/widgets/vanilla/core.js";

const language = calendarLanguage.replace(/[^a-z]/g, "").slice(0, 2) || "en";

export default function BookingCalendar({ widgetId }: { widgetId: string }) {
  const id = widgetId.replace(/[^A-Za-z0-9-]/g, "");
  return (
    <>
      <link rel="stylesheet" href={bookingStyles} precedence="default" />
      <div
        className="booking-widget"
        dangerouslySetInnerHTML={{
          __html: `<div widget="${id}" language="${language}" autosubmit="true"></div>`,
        }}
      />
      <script src={bookingScript} defer />
    </>
  );
}
