import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import heroImg from '../../assets/hero-corporate.jpg';
import { Badge, Button, Container } from '../ui';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-navy-deep pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32">
      {/* Background photograph with high-contrast navy scrim */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="HR consultants and corporate professionals collaborating in a modern office"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1B36]/95 via-[#10264A]/88 to-[#10264A]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1B36]/80 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Subtle architectural accent lines */}
      <div
        className="pointer-events-none absolute top-24 right-[-6rem] h-72 w-72 rounded-full border border-brand-gold/15"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Primary Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <Badge variant="hero" icon={MapPin} className="mb-6">
              Pune &amp; Satara, Maharashtra
            </Badge>

            <h1 className="heading-display text-white">
              Building Better Workplaces.{' '}
              <span className="text-brand-gold">Creating Better Futures.</span>
            </h1>

            <p className="text-lead mt-6 max-w-2xl text-white/85">
              Connecting talent with opportunity through recruitment, professional
              training, skill development, and strategic HR solutions.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                to="/services"
                variant="gold"
                size="lg"
                iconRight={ArrowRight}
              >
                Explore Our Services
              </Button>
              <Button
                to="/corporate-solutions"
                variant="outlineLight"
                size="lg"
                iconRight={ArrowRight}
              >
                Partner With Us
              </Button>
            </div>
          </motion.div>

          {/* Right Column Floating Executive Summary Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-gold">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-xs font-bold tracking-wider text-brand-gold uppercase">
                    Talent &amp; Staffing
                  </p>
                  <h2 className="mt-1 font-heading text-lg font-bold text-white">
                    Structured HR Recruitment
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    Permanent hiring, executive search, bulk staffing, and curated
                    candidate screening aligned with organizational needs.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-xs font-bold tracking-wider text-brand-gold uppercase">
                    Capability Building
                  </p>
                  <h2 className="mt-1 font-heading text-lg font-bold text-white">
                    Training &amp; Skill Development
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    Corporate upskilling, technical workshops, soft-skills training,
                    and campus placement readiness programs.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
