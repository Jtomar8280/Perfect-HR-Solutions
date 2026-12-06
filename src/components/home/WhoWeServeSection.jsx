import { motion } from 'framer-motion';
import { ArrowRight, Building2, Check, GraduationCap, UserCheck } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import { Button, Card, Container, Section } from '../ui';
import { WHO_WE_SERVE } from '../../data/company';

const AUDIENCE_ICONS = {
  'job-seekers': UserCheck,
  employers: Building2,
  institutions: GraduationCap,
};

export default function WhoWeServeSection() {
  return (
    <Section surface="white" id="who-we-serve">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Who We Serve"
          title="Tailored Support for Every Career & Hiring Journey"
          description="Whether you are building your career, scaling an organization, or preparing graduating students, our services are structured around real outcomes."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {WHO_WE_SERVE.map((group, index) => {
            const Icon = AUDIENCE_ICONS[group.id] || UserCheck;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="flex"
              >
                <Card className="flex w-full flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy text-brand-gold">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="font-heading text-xs font-bold tracking-wider text-brand-blue uppercase">
                        {group.subtitle}
                      </span>
                    </div>

                    <h3 className="heading-card mt-5 text-brand-navy">
                      {group.audience}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                      {group.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-brand-border pt-5">
                      {group.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-brand-ink"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <Button
                      to={group.ctaTo}
                      variant="secondary"
                      size="md"
                      iconRight={ArrowRight}
                      className="w-full justify-between"
                    >
                      {group.ctaLabel}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
