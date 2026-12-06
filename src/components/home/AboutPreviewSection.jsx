import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import aboutImg from '../../assets/about-team.jpg';
import SectionHeading from '../SectionHeading';
import { Button, Container, Section } from '../ui';

const ABOUT_POINTS = [
  'Recruitment workflows built around role clarity, cultural fit, and timely shortlisting.',
  'Targeted training and skill development programs bridging academic learning and workplace readiness.',
  'Dedicated regional support for employers, institutions, and job seekers across Pune and Satara.',
];

export default function AboutPreviewSection() {
  return (
    <Section surface="white" id="about-preview">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35 }}
            className="relative lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-light shadow-card">
              <img
                src={aboutImg}
                alt="PERFECT HR SOLUTION consultants reviewing candidate profiles and workforce plans"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-4 rounded-xl border border-brand-border bg-brand-light p-4 sm:absolute sm:-right-4 sm:-bottom-6 sm:mt-0 sm:max-w-xs sm:bg-white sm:shadow-card-hover">
              <p className="eyebrow-label text-brand-blue">Regional Focus</p>
              <p className="mt-1 font-heading text-sm font-bold text-brand-navy">
                Serving Pune &amp; Satara, Maharashtra
              </p>
              <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                Practical recruitment, professional training, and career support under one roof.
              </p>
            </div>
          </motion.div>

          {/* Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow="About PERFECT HR SOLUTION"
              title="A Partner in People and Progress"
              description="PERFECT HR SOLUTION is a Training, Development, and HR Recruiting Firm committed to helping employers build capable teams while guiding individuals toward sustainable, meaningful careers."
            />

            <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
              By combining structured recruitment with practical skill development, we bridge
              the gap between what growing organizations require and what emerging and
              experienced professionals bring to the table.
            </p>

            <ul className="mt-6 space-y-3">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-brand-ink">
                  <CheckCircle2
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button to="/about" variant="primary" size="md" iconRight={ArrowRight}>
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
