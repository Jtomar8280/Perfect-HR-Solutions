import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PlaceholderPage({ title, route }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <div className="flex items-center gap-2 text-sm font-medium text-brand-blue">
        <CheckCircle2 className="h-4 w-4 text-brand-gold" />
        <span>Route Active: {route}</span>
      </div>
      <h1 className="mt-3 text-2xl font-bold text-brand-navy">{title}</h1>
      <p className="mt-2 text-slate-600">
        Placeholder page for PERFECT HR SOLUTION. Step 1 setup & routing verified.
      </p>
    </motion.section>
  );
}
