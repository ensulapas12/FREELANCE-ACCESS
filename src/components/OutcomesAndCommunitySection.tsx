import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  MessageSquarePlus,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  CTA_BANNER,
  DIGITAL_WORKFORCE_STATS,
  FAQ_ITEMS,
  PARTNER_AGENCIES,
  PROGRAM_OUTCOMES,
} from '../data/programData';
import { CutoutHeading, StickerCalendarIcon, WavyDivider } from './PosterPrimitives';
import { ResilientImage } from './ResilientImage';

/**
 * Animated Number Counter for Naga's Digital Workforce cards
 */
const WorkforceCounter: React.FC<{
  target: number;
  prefix?: string;
  suffix?: string;
  formatThousands?: boolean;
}> = ({ target, prefix = '', suffix = '', formatThousands = true }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    let start: number | null = null;
    const duration = 950;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    const frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  const formatted = formatThousands ? count.toLocaleString('en-US') : String(count);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

const CONFETTI_COLORS = [
  '#1F5FBF',
  '#1E9E4A',
  '#E0583A',
  '#FFC93C',
  '#E8655A',
  '#8AD3F4',
];

const CONFETTI_PARTICLES = Array.from({ length: 24 }, (_, idx) => {
  const angle = (idx / 24) * Math.PI * 2;
  const distance = 75 + (idx % 4) * 32;
  return {
    id: idx,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 24,
    rotate: (idx % 2 === 0 ? 1 : -1) * (120 + idx * 14),
    color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
    shape: idx % 3,
  };
});

const ConfettiBurst: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      {CONFETTI_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{ opacity: 0, x: p.x, y: p.y, scale: 1.15, rotate: p.rotate }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          style={{ backgroundColor: p.color }}
          className={`absolute border border-[#2F2F2F] ${
            p.shape === 0
              ? 'h-3 w-3 rounded-full'
              : p.shape === 1
              ? 'h-3 w-3 rounded-sm'
              : 'h-2.5 w-4 rounded-full'
          }`}
        />
      ))}
    </div>
  );
};

const FREELANCE_TRACKS = [
  'Virtual Assistance & Admin Support',
  'Web Development & Software Engineering',
  'Graphic Design, UI/UX & Multimedia',
  'Content Writing, SEO & Digital Marketing',
  'Bookkeeping, Finance & Consulting',
  'Online Teaching & Customer Support',
  'Other Digital / Remote Services',
];

interface OutcomesAndCommunitySectionProps {
  preselectedAgency?: string;
}

export const OutcomesAndCommunitySection: React.FC<OutcomesAndCommunitySectionProps> = ({
  preselectedAgency = '',
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Join Community form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [workType, setWorkType] = useState(FREELANCE_TRACKS[0]);
  const [agencyInterest, setAgencyInterest] = useState('General Community Updates');
  const [formError, setFormError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    workType: string;
    agencyInterest: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedAgency) {
      setAgencyInterest(preselectedAgency);
      setSubmittedData(null);
    }
  }, [preselectedAgency]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      workType,
      agencyInterest,
    });
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    setFullName('');
    setEmail('');
    setWorkType(FREELANCE_TRACKS[0]);
    setAgencyInterest('General Community Updates');
  };

  const scrollToForm = (focusLabel?: string) => {
    if (focusLabel) {
      setAgencyInterest(focusLabel);
      setSubmittedData(null);
    }
    const el = document.getElementById('community-signup-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 8: Expected Program Outcomes (Soft Sky Pastel Canvas) */}
      <section id="outcomes" className="relative bg-[#EAF4FC] pt-10 pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block rounded-full bg-[#1F5FBF] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white border-2 border-[#2F2F2F]">
              Expected Program Outcomes
            </span>
            <CutoutHeading
              text="Building a Stronger and More Secure Freelance Community"
              sizeClass="text-[clamp(1.75rem,7vw,2.75rem)]"
            />
            <p className="text-base sm:text-lg font-semibold leading-relaxed text-[#2F2F2F]/80">
              Through FREELANCE ACCESS, the program aims to achieve tangible improvements across digital readiness, social protection, and career confidence.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 pb-2 pr-1">
            {PROGRAM_OUTCOMES.map((outcome, idx) => (
              <motion.div
                key={outcome.title}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: idx * 0.06 }}
                whileHover={{ y: -4, rotate: idx % 2 === 0 ? -0.7 : 0.7 }}
                className="min-w-0 overflow-hidden rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white shadow-[5px_5px_0_#2F2F2F]"
              >
                <div
                  className="h-3 w-full border-b-2 border-[#2F2F2F]"
                  style={{ backgroundColor: outcome.accentColor }}
                />
                <div className="flex items-start gap-3.5 sm:gap-4 p-5 sm:p-6">
                  <StickerCalendarIcon
                    topColor={outcome.accentColor}
                    label={`0${idx + 1}`}
                    sizeClass="h-12 w-12"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#1E9E4A]" />
                  </StickerCalendarIcon>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg text-[#2F2F2F] leading-snug break-words">
                      {outcome.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#2F2F2F]/80">
                      {outcome.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* SECTION 9: Bright Festival CTA Banner with Current Naga City Plaza Photo */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            className="mt-16 overflow-hidden rounded-[32px] sm:rounded-[36px] border-[3px] border-[#2F2F2F] bg-[#FFC93C] p-5 sm:p-10 lg:p-12 shadow-[6px_6px_0_#2F2F2F] sm:shadow-[8px_8px_0_#2F2F2F]"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 min-w-0 space-y-4">
                <span className="inline-block rounded-full bg-[#2F2F2F] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#FFC93C]">
                  Naga City Freelancer Network
                </span>
                <h2 className="font-display text-[clamp(1.75rem,7vw,2.75rem)] text-[#2F2F2F] leading-[1.08] text-balance">
                  {CTA_BANNER.heading}
                </h2>
                <p className="text-base sm:text-lg font-bold leading-relaxed text-[#2F2F2F]/85 max-w-xl">
                  {CTA_BANNER.subheading}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToForm()}
                    className="group inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-7 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#FFFFFF] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1F5FBF] active:scale-95 whitespace-nowrap"
                  >
                    <span>Join the Community</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 min-w-0">
                <motion.div
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  className="mx-auto max-w-[270px] sm:max-w-none rotate-1 sm:rotate-2 rounded-[28px] border-[6px] border-white bg-white p-2 shadow-[0_14px_30px_rgba(47,47,47,0.18)] outline outline-2 outline-[#2F2F2F]"
                >
                  <ResilientImage
                    src={CTA_BANNER.image.url}
                    alt={CTA_BANNER.image.alt}
                    fallbackLabel={CTA_BANNER.image.fallbackLabel}
                    aspectClass="aspect-[3/2]"
                    className="rounded-2xl"
                  />
                  <div className="flex items-center justify-between px-2 pt-2.5 pb-1">
                    <span className="font-display text-sm text-[#1F5FBF]">
                      Naga City Plaza · Bicol
                    </span>
                    <span className="rounded-full bg-[#1E9E4A] px-2.5 py-0.5 text-[10px] font-black uppercase text-white">
                      Bicol Hub
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        <WavyDivider fill="#F6F5F1" className="mt-16" />
      </section>

      {/* NAGA'S DIGITAL WORKFORCE, BY THE NUMBERS + FAQ + JOIN FORM */}
      <section id="join-community" className="relative bg-[#F6F5F1] pt-10 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Naga's Digital Workforce, By the Numbers */}
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <span className="inline-block rounded-full bg-[#E8655A] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white border-2 border-[#2F2F2F]">
                  Local Context &amp; Facts
                </span>
                <CutoutHeading
                  text="Naga's Digital Workforce, By the Numbers"
                  sizeClass="text-[clamp(1.75rem,7vw,2.75rem)]"
                />
              </div>
              <p className="text-xs font-extrabold text-[#2F2F2F]/65">
                Grounded in public city ordinances and local news reports
              </p>
            </div>

            {/* 4 Verified Data Cards + Final "Share your freelancer story" Card */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 pb-2 pr-1">
              {DIGITAL_WORKFORCE_STATS.map((stat, idx) => (
                <motion.article
                  key={stat.id}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 20, delay: idx * 0.08 }}
                  whileHover={{ y: -4, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
                  className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white shadow-[5px_5px_0_#2F2F2F]"
                >
                  <div
                    className="h-3 w-full border-b-2 border-[#2F2F2F]"
                    style={{ backgroundColor: stat.accentColor }}
                  />
                  <div className="flex flex-1 min-w-0 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block rounded-full border-2 border-[#2F2F2F] bg-[#FBE7A6] px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-[#2F2F2F]">
                          {stat.stickerTag}
                        </span>
                        <span className="rounded-full bg-[#2F2F2F] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-white">
                          Source
                        </span>
                      </div>

                      <div className="mt-4 font-display text-3xl sm:text-4xl text-[#1F5FBF] leading-tight">
                        {typeof stat.targetNumber === 'number' ? (
                          <WorkforceCounter
                            target={stat.targetNumber}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                            formatThousands={stat.targetNumber !== 2016}
                          />
                        ) : (
                          <span className="inline-flex items-center gap-2 text-2xl sm:text-3xl text-[#2F2F2F]">
                            <Building2 className="h-7 w-7 shrink-0 text-[#E0583A]" />
                            <span>{stat.headlineText}</span>
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-sm sm:text-base font-bold leading-relaxed text-[#2F2F2F]">
                        {stat.fact}
                      </p>
                    </div>

                    <div className="mt-6 pt-3.5 border-t-2 border-dashed border-[#2F2F2F]/15">
                      <span className="text-xs font-extrabold text-[#2F2F2F]/75">
                        Source: <strong className="text-[#2F2F2F]">{stat.source}</strong>
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}

              {/* Final Card: Share your freelancer story */}
              <motion.article
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 250, damping: 20, delay: 0.3 }}
                whileHover={{ y: -4 }}
                className="md:col-span-2 lg:col-span-2 flex flex-col justify-between overflow-hidden rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-[#FBE7A6] shadow-[5px_5px_0_#2F2F2F]"
              >
                <div className="h-3 w-full border-b-2 border-[#2F2F2F] bg-[#8AD3F4]" />
                <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
                  <div className="space-y-3 max-w-xl">
                    <span className="inline-block rounded-full border-2 border-[#2F2F2F] bg-white px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-[#2F2F2F]">
                      Community Callout
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#2F2F2F]">
                      Share your freelancer story
                    </h3>
                    <p className="text-sm sm:text-base font-bold leading-relaxed text-[#2F2F2F]/85">
                      Working online from Naga City or anywhere in Bicol? Connect through the community form below so real local freelancer stories and needs can be featured here.
                    </p>
                  </div>

                  <div className="w-full md:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => scrollToForm('Share My Freelancer Story')}
                      className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-6 py-3 text-xs font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#FFFFFF] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1F5FBF] active:scale-95 whitespace-nowrap"
                    >
                      <MessageSquarePlus className="h-4 w-4 shrink-0" />
                      <span>Share Your Story</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </div>
          </div>

          {/* Bottom Split: FAQ Accordion + Join Community Form with Confetti */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {/* Left: FAQ Accordion */}
            <div className="lg:col-span-6 min-w-0 space-y-5">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-[#2F2F2F] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
                  Program Questions
                </span>
                <CutoutHeading
                  text="Frequently Asked Questions"
                  sizeClass="text-[clamp(1.6rem,6.5vw,2.25rem)]"
                />
              </div>

              <div className="space-y-3 pb-1 pr-1">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`overflow-hidden rounded-3xl border-[2.5px] border-[#2F2F2F] transition-colors shadow-[3px_3px_0_#2F2F2F] ${
                        isOpen ? 'bg-[#FBE7A6]' : 'bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="flex min-h-[44px] w-full items-center justify-between gap-3.5 px-4 py-3.5 sm:px-5 sm:py-4 text-left"
                      >
                        <span className="min-w-0 font-display text-base sm:text-lg text-[#2F2F2F] leading-snug break-words">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white transition-transform duration-200 ${
                            isOpen ? 'rotate-180 bg-[#FFC93C]' : ''
                          }`}
                        >
                          <ChevronDown className="h-4 w-4 text-[#2F2F2F]" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t-2 border-dashed border-[#2F2F2F]/20 bg-white/80 px-5 py-4 text-sm font-bold leading-relaxed text-[#2F2F2F]">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Join Community & Partner Inquiry Form */}
            <div id="community-signup-form" className="lg:col-span-6 min-w-0 scroll-mt-24 pb-2 pr-1">
              <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border-[3px] border-[#2F2F2F] bg-white p-5 sm:p-8 shadow-[6px_6px_0_#2F2F2F] sm:shadow-[7px_7px_0_#2F2F2F]">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E9E4A] border-2 border-[#2F2F2F] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>Community &amp; Referral Form</span>
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#2F2F2F]">
                    Join the Community
                  </h3>
                  <p className="text-sm font-bold text-[#2F2F2F]/75">
                    Express interest in FREELANCE ACCESS workshops, Hub workspaces, share your freelancer story, or request a referral guide for a partner agency.
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {submittedData ? (
                    <motion.div
                      key="form-success"
                      initial={{ opacity: 0, scale: 0.92, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="relative mt-6 rounded-3xl border-[2.5px] border-[#2F2F2F] bg-[#FBE7A6] p-7 text-center space-y-4 overflow-hidden"
                    >
                      <ConfettiBurst />

                      <motion.div
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.06 }}
                        className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#1E9E4A] text-white shadow-[3px_3px_0_#2F2F2F]"
                      >
                        <Sparkles className="h-8 w-8" />
                      </motion.div>

                      <div className="relative z-10 space-y-1.5">
                        <h4 className="font-display text-xl sm:text-2xl text-[#2F2F2F]">
                          Welcome aboard, {submittedData.name}!
                        </h4>
                        <p className="text-sm font-bold text-[#2F2F2F]/85">
                          Sample registration preview saved for{' '}
                          <span className="underline decoration-2 decoration-[#1F5FBF]">
                            {submittedData.workType}
                          </span>{' '}
                          ({submittedData.email}) · Focus:{' '}
                          <span className="font-black text-[#1F5FBF]">
                            {submittedData.agencyInterest}
                          </span>
                          .
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="relative z-10 rounded-full border-2 border-[#2F2F2F] bg-white px-5 py-2 text-xs font-black uppercase text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] hover:bg-[#FFC93C] transition-colors active:scale-95"
                      >
                        Register another response
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form-fields"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-6 space-y-4"
                    >
                      <div>
                        <label
                          htmlFor="freelancer-name"
                          className="block text-sm font-extrabold text-[#2F2F2F] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="freelancer-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full rounded-2xl border-2 border-[#2F2F2F] bg-[#F6F5F1] px-4 py-3 text-sm font-bold text-[#2F2F2F] placeholder:text-[#2F2F2F]/45 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F5FBF]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="freelancer-email"
                          className="block text-sm font-extrabold text-[#2F2F2F] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="freelancer-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border-2 border-[#2F2F2F] bg-[#F6F5F1] px-4 py-3 text-sm font-bold text-[#2F2F2F] placeholder:text-[#2F2F2F]/45 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F5FBF]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="freelancer-work-type"
                          className="block text-sm font-extrabold text-[#2F2F2F] mb-1.5"
                        >
                          Type of Freelance Work
                        </label>
                        <select
                          id="freelancer-work-type"
                          value={workType}
                          onChange={(e) => setWorkType(e.target.value)}
                          className="w-full rounded-2xl border-2 border-[#2F2F2F] bg-[#F6F5F1] px-4 py-3 text-sm font-bold text-[#2F2F2F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F5FBF]"
                        >
                          {FREELANCE_TRACKS.map((track) => (
                            <option key={track} value={track}>
                              {track}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="partner-inquiry-select"
                          className="block text-sm font-extrabold text-[#2F2F2F] mb-1.5"
                        >
                          Partnership / Program Inquiry Focus
                        </label>
                        <select
                          id="partner-inquiry-select"
                          value={agencyInterest}
                          onChange={(e) => setAgencyInterest(e.target.value)}
                          className="w-full rounded-2xl border-2 border-[#2F2F2F] bg-[#FBE7A6]/65 px-4 py-3 text-sm font-bold text-[#2F2F2F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F5FBF]"
                        >
                          <option value="General Community Updates">
                            General Community Updates &amp; Hub Access
                          </option>
                          <option value="Share My Freelancer Story">
                            Share My Freelancer Story
                          </option>
                          {PARTNER_AGENCIES.map((agency) => (
                            <option key={agency.id} value={agency.shortName}>
                              Partner Inquiry: {agency.shortName}
                            </option>
                          ))}
                        </select>
                      </div>

                      {formError && (
                        <p
                          role="alert"
                          className="rounded-2xl border-2 border-[#2F2F2F] bg-[#E8655A]/20 px-4 py-2.5 text-xs font-extrabold text-[#2F2F2F]"
                        >
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-6 py-3.5 text-sm font-black uppercase tracking-wide text-white shadow-[4px_4px_0_#FFC93C] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1F5FBF] active:scale-[0.96] whitespace-nowrap"
                      >
                        Join the Community
                      </button>

                      <p className="text-center text-xs font-bold text-[#2F2F2F]/60">
                        Demonstration form only · No personal data is stored or transmitted.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
