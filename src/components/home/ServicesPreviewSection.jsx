import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  Presentation,
  Users,
} from 'lucide-react';
import SectionHeading from '../SectionHeading';
import { Card, Container, Section } from '../ui';
import { HOMEPAGE_SERVICES } from '../../data/services';
import { Link } from 'react-router-dom';

const SERVICE_ICONS = {
  Users,
  Presentation,
  GraduationCap,
  Award,
  BriefcaseBusiness,
  Compass,
};

export default function ServicesPreviewSection() {
  return (
    <Section surface="light" id="services-preview">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our Core Services"
          title="Integrated HR, Recruitment & Training Capabilities"
          description="Practical talent and capability solutions structured for organizations, institutions, and career-focused professionals."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HOMEPAGE_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName] || BriefcaseBusiness;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="flex"
              >
                <Card variant="service" className="flex w-full flex-col justify-between">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-navy">
                      <Icon className="h-6 w-6 text-brand-blue" aria-hidden="true" />
                    </div>
                    <h3 className="heading-card mt-5 text-brand-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-brand-border/70 pt-4">
                    <Link
                      to={service.to}
                      className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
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
