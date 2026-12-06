import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from './Logo';
import { Button, Container } from './ui';
import { COMPANY_INFO, NAV_ITEMS } from '../data/company';
import { HOMEPAGE_SERVICES } from '../data/services';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="footer-surface border-t border-white/10">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Summary */}
          <div className="lg:col-span-4">
            <Logo variant="light" size="md" showTagline={true} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Connecting talent with meaningful career opportunities and empowering organizations
              through structured HR recruitment, training, and workforce development across Pune
              and Satara.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button to="/contact" variant="gold" size="sm" iconRight={ArrowRight}>
                Get in Touch
              </Button>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 font-heading text-xs font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                <MessageCircle className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold tracking-wider text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold tracking-wider text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {HOMEPAGE_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to={service.to} className="footer-link">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold tracking-wider text-white uppercase">
              Offices &amp; Contact
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              {COMPANY_INFO.offices.map((office) => (
                <div key={office.city} className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-heading font-semibold text-white">{office.city}</p>
                    <p className="mt-0.5 text-white/70">{office.address}</p>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="footer-link font-medium text-white"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <span className="text-xs text-white/60">
                  {COMPANY_INFO.emailPlaceholder}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
