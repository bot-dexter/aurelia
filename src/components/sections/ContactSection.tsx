import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  RotateCcw,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import {
  BUDGET_RANGES,
  buildWhatsAppUrl,
  EVENT_TYPES,
  SITE_CONFIG,
} from '../../data/siteConfig';
import { cn } from '../../utils/cn';
import { InstagramIcon } from '../ui/Icons';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/RevealText';
import { SectionHeading } from '../ui/SectionHeading';

interface ContactSectionProps {
  selectedEventType: string;
  onChangeEventType: (eventType: string) => void;
}

interface FormFields {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  eventLocation: string;
  budget: string;
  vision: string;
}

interface SubmittedPayload extends FormFields {
  eventType: string;
}

type FormErrors = Partial<Record<keyof SubmittedPayload, string>>;

const INITIAL_FIELDS: FormFields = {
  name: '',
  phone: '',
  email: '',
  eventDate: '',
  eventLocation: '',
  budget: BUDGET_RANGES[1],
  vision: '',
};

export function ContactSection({
  selectedEventType,
  onChangeEventType,
}: ContactSectionProps) {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<SubmittedPayload | null>(null);
  const [todayIso] = useState(() => new Date().toISOString().split('T')[0]);

  const activeEventType = selectedEventType || EVENT_TYPES[0];

  const validate = (payload: SubmittedPayload): FormErrors => {
    const next: FormErrors = {};
    if (!payload.name.trim() || payload.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = payload.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = 'Please provide a valid phone or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!payload.eventType) {
      next.eventType = 'Please select an event category.';
    }
    if (!payload.eventDate) {
      next.eventDate = 'Please choose your target event date.';
    } else if (payload.eventDate < todayIso) {
      next.eventDate = 'Please select an upcoming date.';
    }
    if (!payload.eventLocation.trim()) {
      next.eventLocation = 'Please share the city or preferred venue.';
    }
    if (!payload.budget) {
      next.budget = 'Please select an estimated budget tier.';
    }
    if (!payload.vision.trim() || payload.vision.trim().length < 10) {
      next.vision = 'Share a few words about your vision, guest count, or mood (min 10 chars).';
    }
    return next;
  };

  const handleFieldChange = (field: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload: SubmittedPayload = {
      ...fields,
      eventType: activeEventType,
    };
    const validationErrors = validate(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData(payload);
  };

  const buildSubmittedWhatsAppLink = (data: SubmittedPayload) => {
    const text = [
      `Hello ${SITE_CONFIG.brandName} Team,`,
      `I would love to inquire about an upcoming event:`,
      `• Name: ${data.name}`,
      `• Event Type: ${data.eventType}`,
      `• Preferred Date: ${data.eventDate}`,
      `• Location: ${data.eventLocation}`,
      `• Estimated Budget: ${data.budget}`,
      `• Vision: ${data.vision}`,
    ].join('\n');
    return buildWhatsAppUrl(text);
  };

  const inputBaseClass = (hasError?: string) =>
    cn(
      'w-full rounded-xl border bg-[#0B0B0E] px-4 py-3.5 text-sm text-[#F5F1EA] placeholder-[#787066] transition-all duration-300 focus:outline-none',
      hasError
        ? 'border-rose-400/70 focus:border-rose-400'
        : 'border-white/12 focus:border-[#D4AF77] focus:shadow-[0_0_20px_rgba(212,175,119,0.12)]'
    );

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B0E] py-24 sm:py-32 lg:py-40"
    >
      {/* Ambient Gold Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-[#D4AF77]/[0.06] blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Conversion Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="08 // Book Your Event"
              title={
                <>
                  YOUR NEXT EVENT DESERVES TO BE{' '}
                  <em className="font-normal italic text-[#D4AF77]">EXTRAORDINARY</em>.
                </>
              }
              subtitle="Let's create something unforgettable."
            />

            <Reveal delay={0.18}>
              <p className="mt-5 text-sm leading-relaxed text-[#B5ADA0] sm:text-base">
                Share your date, setting, and creative ambitions below. We review every inquiry
                personally to prepare a tailored consultation and initial concept direction.
              </p>
            </Reveal>

            {/* Prominent Direct WhatsApp Concierge Card */}
            <Reveal delay={0.25}>
              <div className="mt-8 rounded-3xl border border-[#D4AF77]/35 bg-gradient-to-br from-[#171612] via-[#111115] to-[#0B0B0E] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF77]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    Direct Concierge
                  </span>
                  <MessageCircle className="h-5 w-5 text-[#D4AF77]" />
                </div>

                <h3 className="mt-3 font-display text-2xl text-[#F5F1EA] sm:text-3xl">
                  Prefer Instant Conversation?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B5ADA0]">
                  Connect directly with our creative producer on WhatsApp for rapid date checks,
                  venue brainstorming, or urgent celebration timelines.
                </p>

                <div className="mt-6">
                  <MagneticButton
                    variant="gold"
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>

                <p className="mt-3 text-center font-mono text-[10px] tracking-wider text-[#787066]">
                  Placeholder concierge number: {SITE_CONFIG.whatsappDisplay}
                </p>
              </div>
            </Reveal>

            {/* Secondary Studio Channels */}
            <Reveal delay={0.32}>
              <div className="mt-5 grid grid-cols-1 gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3.5 rounded-2xl border border-white/10 bg-[#111115]/80 px-4 py-3.5 transition-colors hover:border-[#D4AF77]/50"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF77]/25 bg-[#08080A] text-[#D4AF77] transition-colors group-hover:bg-[#D4AF77] group-hover:text-[#08080A]">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787066]">
                        Instagram
                      </p>
                      <p className="break-all text-sm font-medium text-[#F5F1EA] transition-colors group-hover:text-[#D4AF77]">
                        {SITE_CONFIG.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#787066] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D4AF77]" />
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-center justify-between gap-3.5 rounded-2xl border border-white/10 bg-[#111115]/80 px-4 py-3.5 transition-colors hover:border-[#D4AF77]/50"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF77]/25 bg-[#08080A] text-[#D4AF77] transition-colors group-hover:bg-[#D4AF77] group-hover:text-[#08080A]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787066]">
                        Studio Email
                      </p>
                      <p className="break-all text-sm font-medium text-[#F5F1EA] transition-colors group-hover:text-[#D4AF77]">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#787066] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D4AF77]" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Booking Inquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/12 bg-[#111115]/95 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.7)] sm:p-10">
              <AnimatePresence mode="wait">
                {submittedData ? (
                  <motion.div
                    key="inquiry-success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45 }}
                    className="py-6"
                  >
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF77]/45 bg-[#D4AF77]/15 text-[#D4AF77]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>

                    <h3 className="mt-6 font-display text-3xl text-[#F5F1EA] sm:text-4xl">
                      Your Event Brief Is Ready.
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B5ADA0] sm:text-base">
                      Thank you, <span className="text-[#F5F1EA]">{submittedData.name}</span>. Your
                      inquiry details have been validated and prepared. You can dispatch this brief
                      directly to our WhatsApp concierge below or send another inquiry.
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#08080A]/80 p-5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787066]">
                          Event Discipline
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#EBD1A7]">
                          {submittedData.eventType}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787066]">
                          Target Date
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#F5F1EA]">
                          {submittedData.eventDate}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787066]">
                          Location
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#F5F1EA]">
                          {submittedData.eventLocation}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787066]">
                          Investment Tier
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#F5F1EA]">
                          {submittedData.budget}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <MagneticButton
                        variant="gold"
                        href={buildSubmittedWhatsAppLink(submittedData)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send Brief via WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </MagneticButton>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedData(null);
                          setFields(INITIAL_FIELDS);
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B5ADA0] transition-colors hover:border-[#D4AF77]/50 hover:text-[#F5F1EA]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>New Inquiry</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#D4AF77]">
                        Private Event Inquiry
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#787066]">
                        Response within 24h
                      </span>
                    </div>

                    {/* Row 1: Name & Phone/WhatsApp */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="field-name"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#B5ADA0]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="field-name"
                          type="text"
                          value={fields.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder="Your name or organization"
                          aria-invalid={Boolean(errors.name)}
                          className={inputBaseClass(errors.name)}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="field-phone"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#B5ADA0]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="field-phone"
                          type="tel"
                          value={fields.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="+1 / +91 ..."
                          aria-invalid={Boolean(errors.phone)}
                          className={inputBaseClass(errors.phone)}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Email & Event Type */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="field-email"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#B5ADA0]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="field-email"
                          type="email"
                          value={fields.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="you@domain.com"
                          aria-invalid={Boolean(errors.email)}
                          className={inputBaseClass(errors.email)}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="field-type"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#B5ADA0]"
                        >
                          Event Type *
                        </label>
                        <select
                          id="field-type"
                          value={activeEventType}
                          onChange={(e) => onChangeEventType(e.target.value)}
                          className={inputBaseClass(errors.eventType)}
                        >
                          {EVENT_TYPES.map((typeOption) => (
                            <option key={typeOption} value={typeOption} className="bg-[#111115]">
                              {typeOption}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Date & Location */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="field-date"
                          className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#B5ADA0]"
                        >
                          <Calendar className="h-3 w-3 text-[#D4AF77]" />
                          <span>Event Date *</span>
                        </label>
                        <input
                          id="field-date"
                          type="date"
                          min={todayIso}
                          value={fields.eventDate}
                          onChange={(e) => handleFieldChange('eventDate', e.target.value)}
                          aria-invalid={Boolean(errors.eventDate)}
                          className={inputBaseClass(errors.eventDate)}
                        />
                        {errors.eventDate && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{errors.eventDate}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="field-location"
                          className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#B5ADA0]"
                        >
                          <MapPin className="h-3 w-3 text-[#D4AF77]" />
                          <span>Event Location *</span>
                        </label>
                        <input
                          id="field-location"
                          type="text"
                          value={fields.eventLocation}
                          onChange={(e) => handleFieldChange('eventLocation', e.target.value)}
                          placeholder="City, Estate, or Destination"
                          aria-invalid={Boolean(errors.eventLocation)}
                          className={inputBaseClass(errors.eventLocation)}
                        />
                        {errors.eventLocation && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{errors.eventLocation}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 4: Estimated Budget */}
                    <div>
                      <label
                        htmlFor="field-budget"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#B5ADA0]"
                      >
                        Estimated Budget *
                      </label>
                      <select
                        id="field-budget"
                        value={fields.budget}
                        onChange={(e) => handleFieldChange('budget', e.target.value)}
                        className={inputBaseClass(errors.budget)}
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range} className="bg-[#111115]">
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Row 5: Vision */}
                    <div>
                      <label
                        htmlFor="field-vision"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#B5ADA0]"
                      >
                        Tell Us About Your Vision *
                      </label>
                      <textarea
                        id="field-vision"
                        rows={4}
                        value={fields.vision}
                        onChange={(e) => handleFieldChange('vision', e.target.value)}
                        placeholder="Describe your aesthetic inspiration, approximate guest count, entertainment ideas, or key atmosphere goals..."
                        aria-invalid={Boolean(errors.vision)}
                        className={cn(inputBaseClass(errors.vision), 'resize-y')}
                      />
                      {errors.vision && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{errors.vision}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <MagneticButton type="submit" variant="gold" className="w-full py-4">
                        <Send className="h-4 w-4" />
                        <span>Submit Event Inquiry</span>
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
