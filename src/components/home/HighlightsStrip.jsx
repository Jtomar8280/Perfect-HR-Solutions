import { motion } from 'framer-motion';
import { Award, Briefcase, CheckCircle2, Clock3, MapPin } from 'lucide-react';
import { Badge, Container } from '../ui';
import { TRUST_HIGHLIGHTS } from '../../data/company';

const HIGHLIGHT_ICONS = {
  'regional-presence': MapPin,
  'recruitment-scope': Briefcase,
  'training-focus': Award,
  'verified-metrics': Clock3,
};

export default function HighlightsStrip() {
  return (
    <section
      aria-label="Service Highlights"
      className="relative z-20 -mt-10 pb-8 sm:-mt-12"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.3 }}
          className="grid gap-4 rounded-2xl border border-brand-border bg-white p-5 shadow-elevated sm:grid-cols-2 sm:p-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-brand-border"
        >
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.id] || CheckCircle2;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between px-2 py-2 lg:px-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-heading text-xs font-bold tracking-wider text-brand-blue uppercase">
                    <Icon className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                    {item.label}
                  </span>
                  {item.isPlaceholder && (
                    <Badge variant="notice" className="px-2 py-0.5 text-[10px]">
                      Placeholder
                    </Badge>
                  )}
                </div>
                <p className="mt-2 font-heading text-lg font-bold text-brand-navy">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
