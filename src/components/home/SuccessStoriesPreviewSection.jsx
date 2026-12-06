import { motion } from 'framer-motion';
import { ArrowRight, Info, Quote, Sparkles } from 'lucide-react';
import workshopImg from '../../assets/training-workshop.jpg';
import SectionHeading from '../SectionHeading';
import { Badge, Button, Card, Container, Section } from '../ui';
import { SAMPLE_STORIES_PLACEHOLDERS } from '../../data/company';

export default function SuccessStoriesPreviewSection() {
  return (
    <Section surface="light" id="success-stories-preview">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Success Stories & Activities"
            title="Real Opportunities. Meaningful Careers."
            description="A dedicated space for verified candidate placements, approved testimonials, and campus training highlights."
          />

          <div className="shrink-0">
            <Button
              to="/success-stories"
              variant="secondary"
              size="md"
              iconRight={ArrowRight}
            >
              View Success Stories
            </Button>
          </div>
        </div>

        {/* Clear Placeholder Disclosure Banner */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-amber-300/80 bg-amber-50/90 p-4 text-sm text-amber-950">
          <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-700" aria-hidden="true" />
          <p>
            <strong>Demo Placeholder Notice:</strong> The entries below are clearly
            marked placeholders. Verified placement figures, real candidate stories,
            client testimonials, and official event photographs will be published only
            after formal confirmation and written permission from PERFECT HR SOLUTION.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {SAMPLE_STORIES_PLACEHOLDERS.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="flex"
            >
              <Card className="flex w-full flex-col justify-between overflow-hidden p-0">
                <div>
                  {story.useWorkshopImage ? (
                    <div className="relative overflow-hidden border-b border-brand-border">
                      <img
                        src={workshopImg}
                        alt="Illustrative corporate training and campus workshop session"
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant="notice" className="shadow-sm">
                          {story.badge}
                        </Badge>
                      </div>
                    </div>
                  ) : (
                    <div className="border-b border-brand-border bg-brand-light/70 px-6 py-4">
                      <Badge variant="notice">{story.badge}</Badge>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-blue uppercase">
                      {story.useWorkshopImage ? (
                        <Sparkles className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
                      ) : (
                        <Quote className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
                      )}
                      <span>{story.category}</span>
                    </div>

                    <h3 className="heading-card mt-2.5 text-brand-navy">
                      {story.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                      {story.summary}
                    </p>
                  </div>
                </div>

                <div className="border-t border-brand-border bg-brand-light/50 px-6 py-3.5">
                  <p className="text-xs font-medium text-brand-muted">{story.meta}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
