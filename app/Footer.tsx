import settings from "@/content/settings.json";

const digits = (value: string) => value.replace(/\D/g, "");

const contactLinks = [
  { label: settings.phone, href: `tel:+${digits(settings.phone)}`, external: false },
  { label: settings.email, href: `mailto:${settings.email}`, external: false },
  { label: "WhatsApp", href: `https://wa.me/${digits(settings.whatsapp)}`, external: true },
  {
    label: `@${settings.instagram}`,
    href: `https://www.instagram.com/${settings.instagram}`,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <img
              src="/images/logo.png"
              alt={`${settings.siteName} logo`}
              className="footer__logo"
            />
            <p className="footer__tagline">{settings.footerTagline}</p>
          </div>
          <div>
            <p className="footer__contact-eyebrow">Get in touch</p>
            <div className="footer__links">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer__link"
                  {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  <span className="footer__link-dot" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 {settings.siteName}</span>
          <span>{settings.footerLocation}</span>
        </div>
      </div>
    </footer>
  );
}
