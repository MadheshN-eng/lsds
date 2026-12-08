import React, { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OfficeLocationMap } from '../components/OfficeLocationMap';
import { Reveal } from '../components/Reveal';
import { DarkSpotlightSection } from '../components/Spotlight';
import { WebsiteButton } from '../components/WebsiteButton';
import {
  CONTACT_INFO,
  SERVICES,
  SERVICE_CATEGORIES,
  type RoutePath,
} from '../data/lumiereData';

type ConsultationPageProps = {
  preselectedService: string;
  onNavigate: (path: RoutePath) => void;
};

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const ALL_SERVICE_OPTIONS = [
  ...SERVICE_CATEGORIES.map((c) => c.title),
  ...SERVICES.filter(
    (s) => !SERVICE_CATEGORIES.some((c) => c.title.toLowerCase() === s.title.toLowerCase())
  ).map((s) => s.title),
];

export function ConsultationPage({
  preselectedService,
  onNavigate,
}: ConsultationPageProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    location: '',
    service: preselectedService || '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedData(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.company.trim()) next.company = 'Please enter your company or organisation.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.location.trim()) next.location = 'Please enter your city or site location.';
    if (!form.service) next.service = 'Please select a service.';
    if (!form.message.trim()) next.message = 'Please share your requirements or scope.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm({
      name: '',
      company: '',
      email: '',
      phone: '',
      location: '',
      service: '',
      message: '',
    });
    setErrors({});
  };

  const whatsappText = encodeURIComponent(
    `Hello Lumiere Security & Detective Services, I would like to request a consultation${
      form.service ? ` regarding ${form.service}` : ''
    }.`
  );

  return (
    <DarkSpotlightSection className="py-[48px] lg:py-[72px]" showGrid={false}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-[112px]">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'Request a Consultation' }]}
          onNavigate={onNavigate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Intro + Direct Contact & WhatsApp */}
          <Reveal className="lg:col-span-5 flex flex-col gap-5">
            <p className="font-bold text-[11px] leading-[17px] tracking-[1.8px] text-[#c6a15b]">
              06 / REQUEST A CONSULTATION
            </p>
            <h1 className="font-heading font-extrabold text-[36px] sm:text-[46px] lg:text-[54px] leading-[40px] sm:leading-[50px] lg:leading-[58px] tracking-[-1.5px] lg:tracking-[-2.2px] text-[var(--text-primary)]">
              Request a <span className="text-gold-gradient">Consultation</span>
            </h1>
            <p className="text-[15px] lg:text-[18px] leading-[25px] lg:leading-[28px] text-[var(--text-secondary)]">
              Tell us what you need to protect or investigate. Share your priorities and the scope
              you’d like to discuss.
            </p>

            {/* Direct Contact Glass Card */}
            <div className="glass-panel rounded-[16px] p-5 lg:p-6 flex flex-col gap-4 mt-1">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#c6a15b]">
                  Corporate Office
                </p>
                <p className="mt-1 text-[13.5px] leading-[21px] text-[var(--text-secondary)]">
                  {CONTACT_INFO.address}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#c6a15b]">
                    Click-to-Call
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {CONTACT_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+91${phone}`}
                        className="text-[14px] font-semibold text-[var(--text-primary)] hover:text-[#c6a15b] transition-colors"
                      >
                        +91 {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#c6a15b]">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="mt-1 block text-[14px] font-semibold text-[var(--text-primary)] hover:text-[#c6a15b] transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c6a15b] px-4 py-2.5 text-[13px] font-semibold text-[#101f3b] transition-all hover:bg-[#d8b775]"
                >
                  <span>Chat on WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={`tel:+91${CONTACT_INFO.phones[0]}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[#c6a15b] hover:text-[#c6a15b]"
                >
                  <span>Call +91 {CONTACT_INFO.phones[0]}</span>
                </a>
              </div>

              <p className="border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                {CONTACT_INFO.licence}
              </p>
            </div>
          </Reveal>

          {/* Right Column: Floating-Label Enquiry Form */}
          <Reveal delayMs={80} className="lg:col-span-7 glass-panel rounded-[18px] p-6 sm:p-8">
            {submittedData ? (
              <div className="flex flex-col gap-5 py-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#c6a15b] text-[#101f3b] text-xl font-bold">
                  ✓
                </div>
                <h2 className="font-heading font-bold text-[24px] lg:text-[28px] text-[var(--text-primary)]">
                  Consultation Request Ready
                </h2>
                <p className="text-[14px] lg:text-[15px] leading-[23px] text-[var(--text-secondary)]">
                  Thank you,{' '}
                  <span className="font-semibold text-[var(--text-primary)]">
                    {submittedData.name}
                  </span>
                  . Your enquiry for{' '}
                  <span className="font-semibold text-[#c6a15b]">{submittedData.service}</span>{' '}
                  from{' '}
                  <span className="font-semibold text-[var(--text-primary)]">
                    {submittedData.company}
                  </span>{' '}
                  ({submittedData.location}) has been prepared.
                </p>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] p-4 text-[13px] text-[var(--text-secondary)] space-y-1.5">
                  <p>
                    <strong className="text-[var(--text-primary)]">Email:</strong>{' '}
                    {submittedData.email}
                  </p>
                  <p>
                    <strong className="text-[var(--text-primary)]">Phone:</strong>{' '}
                    {submittedData.phone}
                  </p>
                  <p>
                    <strong className="text-[var(--text-primary)]">Scope:</strong>{' '}
                    {submittedData.message}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <WebsiteButton
                    label="Send via Email Client"
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      `Consultation Request: ${submittedData.service} - ${submittedData.company}`
                    )}&body=${encodeURIComponent(
                      `Name: ${submittedData.name}\nCompany: ${submittedData.company}\nEmail: ${submittedData.email}\nPhone: ${submittedData.phone}\nLocation: ${submittedData.location}\nService: ${submittedData.service}\n\nMessage:\n${submittedData.message}`
                    )}`}
                  />
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello LSDS, my name is ${submittedData.name} (${submittedData.company}, ${submittedData.location}). I would like to discuss ${submittedData.service}: ${submittedData.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[8px] border border-[#c6a15b] px-[18px] py-[13px] text-[14px] font-semibold text-[#c6a15b] hover:bg-[#c6a15b]/12 transition-colors"
                  >
                    <span>Send via WhatsApp ↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-[8px] border border-[var(--border-subtle)] px-[18px] py-[13px] text-[14px] font-semibold text-[var(--text-primary)] hover:border-[#c6a15b] transition-colors"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div>
                  <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-[var(--text-primary)]">
                    Tell us about your requirements
                  </h2>
                  <p className="mt-1 text-[12px] text-[var(--text-muted)]">
                    All fields marked * are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="floating-field">
                    <input
                      id="consult-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder=" "
                      aria-invalid={Boolean(errors.name)}
                      className={`floating-input ${errors.name ? '!border-red-500' : ''}`}
                    />
                    <label htmlFor="consult-name" className="floating-label">
                      Full name *
                    </label>
                    {errors.name && (
                      <p className="mt-1 text-[11px] font-medium text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div className="floating-field">
                    <input
                      id="consult-company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={(e) => {
                        setForm({ ...form, company: e.target.value });
                        if (errors.company) setErrors({ ...errors, company: undefined });
                      }}
                      placeholder=" "
                      aria-invalid={Boolean(errors.company)}
                      className={`floating-input ${errors.company ? '!border-red-500' : ''}`}
                    />
                    <label htmlFor="consult-company" className="floating-label">
                      Company / Organisation *
                    </label>
                    {errors.company && (
                      <p className="mt-1 text-[11px] font-medium text-red-400">{errors.company}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="floating-field">
                    <input
                      id="consult-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder=" "
                      aria-invalid={Boolean(errors.email)}
                      className={`floating-input ${errors.email ? '!border-red-500' : ''}`}
                    />
                    <label htmlFor="consult-email" className="floating-label">
                      Work email *
                    </label>
                    {errors.email && (
                      <p className="mt-1 text-[11px] font-medium text-red-400">{errors.email}</p>
                    )}
                  </div>

                  <div className="floating-field">
                    <input
                      id="consult-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder=" "
                      aria-invalid={Boolean(errors.phone)}
                      className={`floating-input ${errors.phone ? '!border-red-500' : ''}`}
                    />
                    <label htmlFor="consult-phone" className="floating-label">
                      Phone number *
                    </label>
                    {errors.phone && (
                      <p className="mt-1 text-[11px] font-medium text-red-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="floating-field">
                    <input
                      id="consult-location"
                      name="location"
                      type="text"
                      value={form.location}
                      onChange={(e) => {
                        setForm({ ...form, location: e.target.value });
                        if (errors.location) setErrors({ ...errors, location: undefined });
                      }}
                      placeholder=" "
                      aria-invalid={Boolean(errors.location)}
                      className={`floating-input ${errors.location ? '!border-red-500' : ''}`}
                    />
                    <label htmlFor="consult-location" className="floating-label">
                      Location / City *
                    </label>
                    {errors.location && (
                      <p className="mt-1 text-[11px] font-medium text-red-400">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div className="floating-field">
                    <select
                      id="consult-service"
                      name="service"
                      value={form.service}
                      onChange={(e) => {
                        setForm({ ...form, service: e.target.value });
                        if (errors.service) setErrors({ ...errors, service: undefined });
                      }}
                      aria-invalid={Boolean(errors.service)}
                      className={`floating-input floating-select ${
                        errors.service ? '!border-red-500' : ''
                      }`}
                    >
                      <option value="">Choose a service</option>
                      {ALL_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="consult-service" className="floating-label">
                      Service of interest *
                    </label>
                    {errors.service && (
                      <p className="mt-1 text-[11px] font-medium text-red-400">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div className="floating-field">
                  <textarea
                    id="consult-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder=" "
                    aria-invalid={Boolean(errors.message)}
                    className={`floating-input min-h-[112px] resize-y ${
                      errors.message ? '!border-red-500' : ''
                    }`}
                  />
                  <label htmlFor="consult-message" className="floating-label">
                    How can we help? (Share site scope; omit sensitive details) *
                  </label>
                  {errors.message && (
                    <p className="mt-1 text-[11px] font-medium text-red-400">{errors.message}</p>
                  )}
                </div>

                <div>
                  <WebsiteButton
                    type="submit"
                    label="Send enquiry"
                    className="w-full sm:w-auto !justify-center !gap-2 px-6"
                  />
                </div>
              </form>
            )}
          </Reveal>
        </div>

        {/* Interactive Office Location Map */}
        <Reveal delayMs={120} className="mt-10 lg:mt-14">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <p className="font-bold text-[11px] leading-[17px] tracking-[1.8px] text-[#c6a15b]">
                  OFFICE LOCATION
                </p>
                <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-[var(--text-primary)] mt-1">
                  Visit Our Corporate Office in Madipakkam, Chennai
                </h2>
              </div>
              <a
                href={CONTACT_INFO.mapShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  const win = window.open(CONTACT_INFO.mapShortUrl, '_blank', 'noopener,noreferrer');
                  if (win) {
                    e.preventDefault();
                  } else {
                    e.preventDefault();
                    window.location.assign(CONTACT_INFO.mapShortUrl);
                  }
                }}
                className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#c6a15b] hover:underline shrink-0"
              >
                Open in Google Maps ↗
              </a>
            </div>
            <OfficeLocationMap />
          </div>
        </Reveal>
      </div>
    </DarkSpotlightSection>
  );
}
