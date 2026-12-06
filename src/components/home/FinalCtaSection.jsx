import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, PhoneCall } from 'lucide-react';
import { Button, Container, Section } from '../ui';

export default function FinalCtaSection() {
  return (
    <Section surface="white" id="final-cta">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35 }}
          className="relative overflow-hidden rounded-2xl border border-brand-navy/15 bg-brand-navy px-6 py-12 text-center shadow-elevated sm:px-12 sm:py-16"
        >
          {/* Subtle corner accent */}
          <div
            className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full border border-brand-gold/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full border border-white/10"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="eyebrow-label text-brand-gold">
              Pune &amp; Satara Offices
            </span>

            <h2 className="heading-section mt-3 text-white sm:text-4xl">
              Let&apos;s Build Your Next Opportunity
            </h2>

            <p className="text-lead mt-4 text-white/80">
              Speak with our recruitment and training advisors for hiring requirements,
              institutional workshops, or career guidance.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center">
              <Button
                to="/contact"
                variant="gold"
                size="lg"
                icon={PhoneCall}
                iconRight={ArrowRight}
              >
                Contact Our Team
              </Button>
              <Button
                to="/careers"
                variant="outlineLight"
                size="lg"
                icon={Briefcase}
              >
                Explore Careers
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
