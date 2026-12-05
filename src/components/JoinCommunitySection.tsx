import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { ConfettiCanvas } from './ConfettiCanvas';
import { CutoutHeading, WavyDivider } from './PosterPrimitives';

export const JoinCommunitySection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [freelanceWork, setFreelanceWork] = useState('');
  const [botField, setBotField] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [burstKey, setBurstKey] = useState(0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');

    try {
      const payload = new URLSearchParams({
        'form-name': 'join-community',
        'bot-field': botField,
        fullName: fullName.trim(),
        email: email.trim(),
        freelanceWork: freelanceWork.trim(),
      });

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('success');
      setBurstKey((prev) => prev + 1);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="join"
      className="cv-section relative scroll-mt-24 bg-[#EAF4FC] pt-8 sm:pt-14"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center space-y-2">
          <CutoutHeading
            text="Join the Community"
            centered
            sizeClass="text-[clamp(1.6rem,6.2vw,2.75rem)]"
          />
          <p className="mx-auto max-w-xl text-base font-semibold leading-relaxed text-[#2F2F2F]/85">
            An online community where freelancers can exchange knowledge, share experiences, build connections, and receive peer support.
          </p>
        </div>

        {/* Simple Sticker-Style Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="relative mx-auto mt-4 sm:mt-6 max-w-xl overflow-visible rounded-[24px] sm:rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white p-4 sm:p-7 shadow-[4px_4px_0_#2F2F2F] md:shadow-[6px_6px_0_#2F2F2F]"
        >
          {status === 'success' ? (
            <div className="relative py-6 text-center space-y-3">
              <ConfettiCanvas burstKey={burstKey} particleCount={36} />
              <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#1E9E4A] text-white shadow-[3px_3px_0_#2F2F2F]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="relative z-10 font-display text-2xl text-[#2F2F2F]">
                Thank you for joining! We&apos;ll be in touch.
              </p>
            </div>
          ) : (
            <form
              name="join-community"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-3 sm:space-y-4"
            >
              <input type="hidden" name="form-name" value="join-community" />

              {/* Hidden Honeypot Field */}
              <p className="hidden" aria-hidden="true">
                <label>
                  Don&apos;t fill this out if you&apos;re human:{' '}
                  <input
                    type="text"
                    name="bot-field"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </p>

              <div>
                <label
                  htmlFor="join-full-name"
                  className="block text-sm font-extrabold text-[#2F2F2F] mb-1"
                >
                  Full name <span className="text-[#E0583A]">*</span>
                </label>
                <input
                  id="join-full-name"
                  type="text"
                  name="fullName"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border-2 border-[#2F2F2F] bg-[#F6F5F1] px-3.5 py-2.5 text-base font-semibold text-[#2F2F2F] placeholder:text-[#2F2F2F]/45 focus:bg-white focus:outline-2 focus:outline-offset-1 focus:outline-[#1F5FBF]"
                />
              </div>

              <div>
                <label
                  htmlFor="join-email"
                  className="block text-sm font-extrabold text-[#2F2F2F] mb-1"
                >
                  Email <span className="text-[#E0583A]">*</span>
                </label>
                <input
                  id="join-email"
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border-2 border-[#2F2F2F] bg-[#F6F5F1] px-3.5 py-2.5 text-base font-semibold text-[#2F2F2F] placeholder:text-[#2F2F2F]/45 focus:bg-white focus:outline-2 focus:outline-offset-1 focus:outline-[#1F5FBF]"
                />
              </div>

              <div>
                <label
                  htmlFor="join-freelance-work"
                  className="block text-sm font-extrabold text-[#2F2F2F] mb-1"
                >
                  Type of freelance work
                </label>
                <input
                  id="join-freelance-work"
                  type="text"
                  name="freelanceWork"
                  value={freelanceWork}
                  onChange={(e) => setFreelanceWork(e.target.value)}
                  placeholder="e.g., virtual assistant, web developer"
                  className="min-h-[48px] w-full rounded-xl border-2 border-[#2F2F2F] bg-[#F6F5F1] px-3.5 py-2.5 text-base font-semibold text-[#2F2F2F] placeholder:text-[#2F2F2F]/45 focus:bg-white focus:outline-2 focus:outline-offset-1 focus:outline-[#1F5FBF]"
                />
              </div>

              {status === 'error' && (
                <p
                  role="alert"
                  className="rounded-xl border-2 border-[#E0583A] bg-[#E8655A]/15 px-3.5 py-2 text-sm font-bold text-[#2F2F2F]"
                >
                  Unable to submit right now. Please check your connection and try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#1F5FBF] px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#2F2F2F] md:shadow-[4px_4px_0_#2F2F2F] transition-transform duration-150 hover:bg-[#1E9E4A] active:scale-[0.96] disabled:opacity-65 whitespace-nowrap"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>
                  {status === 'submitting' ? 'Submitting...' : 'Join the Community'}
                </span>
              </button>
            </form>
          )}
        </motion.div>
      </div>

      <WavyDivider fill="#E9F7EF" className="mt-8 sm:mt-12" />
    </section>
  );
};
