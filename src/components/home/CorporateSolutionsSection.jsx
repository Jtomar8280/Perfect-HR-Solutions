import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import meetingImg from '../../assets/corporate-meeting.jpg';
import SectionHeading from '../SectionHeading';
import { Button, Container, Section } from '../ui';
import { CORPORATE_SOLUTIONS_PILLARS } from '../../data/company';

export default function CorporateSolutionsSection() {
  return (
    <Section surface="navy" id="corporate-solutions-preview" className="relative overflow-hidden">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-6"
          >
            <SectionHeading
              theme="dark"
              eyebrow="Corporate Solutions"
              title="People Solutions That Drive Business Growth"
              description="Partner with PERFECT HR SOLUTION for structured hiring pipelines, workforce upskilling, and dependable institutional collaborations."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CORPORATE_SOLUTIONS_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-white/12 bg-white/5 p-5 transition-colors hover:border-brand-gold/40 hover:bg-white/10"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4.5 w-4.5 shrink-0 text-brand-gold"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button
                to="/corporate-solutions"
                variant="gold"
                size="lg"
                iconRight={ArrowRight}
              >
                Discuss a Partnership
              </Button>
            </div>
          </motion.div>

          {/* Right Corporate Visual */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-brand-navy-deep shadow-elevated">
              <img
                src={meetingImg}
                alt="Corporate leaders and HR advisors discussing strategic workforce partnerships"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-white/10 bg-white/5 px-6 py-4">
                <p className="font-heading text-sm font-semibold text-white">
                  Built for Employers &amp; Academic Institutions
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Dedicated coordination for hiring drives, customized workshops, and campus partnerships in Pune and Satara.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
