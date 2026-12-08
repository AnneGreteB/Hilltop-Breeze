import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "../../Nav";
import Footer from "../../Footer";
import Gallery from "../../Gallery";
import BookingCalendar from "../../BookingCalendar";
import apartmentsContent from "@/content/apartments.json";
import booking from "@/content/booking.json";
import settings from "@/content/settings.json";

const { apartments } = apartmentsContent;

// Static export: one HTML file per apartment, and nothing else under /apartments.
export const dynamicParams = false;

export function generateStaticParams() {
  return apartments.map((apt) => ({ slug: apt.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => apartments.find((apt) => apt.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const apt = find((await params).slug);
  if (!apt) return {};
  const title = `${apt.name} — ${settings.siteName}, Curaçao`;
  return {
    title,
    description: apt.description,
    alternates: { canonical: `/apartments/${apt.slug}` },
    openGraph: {
      title,
      description: apt.description,
      type: "website",
      images: [{ url: apt.image, alt: apt.imageAlt }],
    },
  };
}

export default async function ApartmentPage({ params }: Props) {
  const apt = find((await params).slug);
  if (!apt) notFound();

  const others = apartments.filter((other) => other.slug !== apt.slug);
  const paragraphs = apt.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <>
      <Nav siteName={settings.siteName} homeHref="/" bookHref="#availability" />

      <main>
        <section className="section apt-head">
          <div className="container">
            <a href="/#apartments" className="apt-back">
              ← All apartments
            </a>
            <div className="apt-head__row">
              <div>
                <p className="eyebrow">The apartments</p>
                <h1 className="section-title apt-head__title">{apt.name}</h1>
                <p className="lead apt-head__lead">{apt.description}</p>
              </div>
              <a href="#availability" className="btn btn--primary apt-head__cta">
                Check availability&ensp;→
              </a>
            </div>
            <dl className="apt-facts">
              {apt.facts.map((fact) => (
                <div key={fact.label} className="apt-facts__item">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Gallery photos={apt.gallery} name={apt.name} />
          </div>
        </section>

        <section className="section apt-details">
          <div className="container apt-details__grid">
            <div>
              <h2 className="apt-subtitle">About the apartment</h2>
              {paragraphs.map((p) => (
                <p key={p} className="lead apt-details__para">
                  {p}
                </p>
              ))}
            </div>
            <div>
              <h2 className="apt-subtitle">Amenities</h2>
              <ul className="amenities apt-amenities">
                {apt.amenities.map((item) => (
                  <li key={item} className="amenity">
                    <span className="amenity__dot" />
                    <span className="amenity__label">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="availability" className="section section--tint">
          <div className="container">
            <div className="section-intro">
              <p className="eyebrow">Booking · {apt.name}</p>
              <h2 className="section-title">{booking.heading}</h2>
              <p className="lead">{booking.intro}</p>
            </div>
            <BookingCalendar widgetId={apt.widgetId} />
            {booking.note ? <p className="booking-note">{booking.note}</p> : null}
          </div>
        </section>

        {apartmentsContent.goodToKnow.length > 0 && (
          <section className="section">
            <div className="container">
              <h2 className="apt-subtitle">Good to know</h2>
              <ul className="apt-know__list">
                {apartmentsContent.goodToKnow.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="section section--tint">
          <div className="container">
            <div className="section-intro">
              <p className="eyebrow">Also at {settings.siteName}</p>
              <h2 className="section-title">The other apartments</h2>
            </div>
            <div className="card-grid card-grid--two">
              {others.map((other) => (
                <a key={other.slug} href={`/apartments/${other.slug}`} className="card card--link">
                  <img src={other.image} alt={other.imageAlt} className="card__img" loading="lazy" />
                  <div className="card__body">
                    <h3 className="card__title">{other.name}</h3>
                    <p className="card__text">{other.description}</p>
                    <span className="btn btn--primary card__btn">See apartment&ensp;→</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
