import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { servicesData } from '../../data/services';
import { siteConfig } from '../../data/siteConfig';
import { SectionDivider } from '../UI/SectionDivider';

interface ContactProps {
  preselectedService: string;
}

interface FormValues {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  serviceNeeded: string;
  propertyType: string;
  message: string;
  consent: boolean;
  websiteHoneypot: string; // Anti-spam honeypot
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export const Contact: React.FC<ContactProps> = ({ preselectedService }) => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    serviceNeeded: preselectedService || '',
    propertyType: '',
    message: '',
    consent: false,
    websiteHoneypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, serviceNeeded: preselectedService }));
      setErrors((prev) => ({ ...prev, serviceNeeded: undefined }));
      setStatus('idle');
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.phone.trim() || values.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.serviceNeeded) {
      next.serviceNeeded = 'Please select the service you need.';
    }
    if (!values.consent) {
      next.consent = 'Please confirm that ISPMC may contact you regarding this enquiry.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Silent drop for bots filling the honeypot field
    if (values.websiteHoneypot.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');

    if (siteConfig.formIntegration.configured && siteConfig.formIntegration.endpointUrl) {
      try {
        await fetch(siteConfig.formIntegration.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: values.fullName,
            company: values.company,
            phone: values.phone,
            email: values.email,
            serviceNeeded: values.serviceNeeded,
            propertyType: values.propertyType,
            message: values.message,
          }),
        });
      } catch {
        // Fallback cleanly to UI state; backend logging should be verified upon deployment
      }
    } else {
      await new Promise((resolve) => setTimeout(resolve, 450));
    }

    setStatus('submitted');
  };

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const { contact } = siteConfig;

  return (
    <section
      id="contact"
      className="bg-[#F6EBD0] py-14 md:py-24 border-t border-[#C8921A]/20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">Get In Touch</p>
          <h2 className="mt-3 font-editorial text-[28px] md:text-[40px] font-semibold text-[#14213D] leading-[1.15]">
            Request a Free Consultation
          </h2>
          <SectionDivider className="my-5" />
          <p className="text-[16px] md:text-[17px] leading-[1.7] text-[#2B3245]">
            Tell us about your requirement and our team will get back to you within 24 hours.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Contact Details & Map */}
          <div className="lg:col-span-5 bg-white text-[#14213D] border border-[#C8921A]/25 rounded-xl p-7 md:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(20,33,61,0.16)]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
                Direct Consultancy Desk
              </p>
              <h3 className="mt-2 font-editorial text-[28px] font-semibold text-[#14213D]">
                Contact Information
              </h3>
              <p className="mt-2 text-[14px] text-[#2B3245]/70 leading-relaxed">
                All contact details below are centrally managed in{' '}
                <code className="text-[#9A6A10]/90 text-xs">siteConfig.ts</code> and awaiting final
                client confirmation.
              </p>

              <ul className="mt-7 space-y-5 text-[14.5px]">
                <li className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-[#9A6A10] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#2B3245]/55">Phone</p>
                    {contact.phoneHref ? (
                      <a href={contact.phoneHref} className="hover:text-[#9A6A10] transition-colors">
                        {contact.phoneDisplay}
                      </a>
                    ) : (
                      <p className="text-[#2B3245]/90">{contact.phoneDisplay}</p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <MessageCircle
                    className="h-5 w-5 text-[#9A6A10] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#2B3245]/55">
                      WhatsApp
                    </p>
                    {contact.whatsappNumber ? (
                      <a
                        href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
                          contact.whatsappPrefill
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#9A6A10] transition-colors"
                      >
                        {contact.whatsappDisplay}
                      </a>
                    ) : (
                      <p className="text-[#2B3245]/90">{contact.whatsappDisplay}</p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-[#9A6A10] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#2B3245]/55">Email</p>
                    {contact.emailHref ? (
                      <a href={contact.emailHref} className="hover:text-[#9A6A10] transition-colors">
                        {contact.emailDisplay}
                      </a>
                    ) : (
                      <p className="text-[#2B3245]/90">{contact.emailDisplay}</p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#9A6A10] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#2B3245]/55">
                      Office Address
                    </p>
                    <p className="text-[#2B3245]/90">{contact.officeAddress}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 text-[#9A6A10] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#2B3245]/55">
                      Working Hours
                    </p>
                    <p className="text-[#2B3245]/90">{contact.workingHours}</p>
                  </div>
                </li>
              </ul>

              {/* Social Links */}
              <div className="mt-7 pt-6 border-t border-[#14213D]/10">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#2B3245]/55 mb-3">
                  Social Channels [CONFIRM]
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="rounded-md border border-[#14213D]/15 px-3 py-1.5 text-xs font-medium text-[#2B3245]/85 hover:border-[#C8921A] hover:text-[#9A6A10] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Maps Embed / Placeholder */}
            <div className="mt-7 overflow-hidden rounded-lg border border-[#14213D]/15 bg-[#FAF8F3]">
              {contact.googleMapsEmbedUrl ? (
                <iframe
                  title="ISPMC Office Location Map"
                  src={contact.googleMapsEmbedUrl}
                  className="h-44 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="h-40 px-5 flex flex-col items-center justify-center text-center">
                  <MapPin className="h-6 w-6 text-[#9A6A10]/70 mb-2" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6A10]">
                    Google Maps Embed [CONFIRM]
                  </p>
                  <p className="mt-1 text-xs text-[#2B3245]/60 max-w-xs">
                    Add verified office coordinates in siteConfig.ts to activate interactive map.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Consultation / Quote Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#C8921A]/25 p-7 md:p-9 shadow-[0_12px_36px_rgba(20,33,61,0.06)]">
            {status === 'submitted' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6EBD0] text-[#9A6A10]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-editorial text-[30px] font-semibold text-[#14213D]">
                  {siteConfig.formIntegration.configured
                    ? "Thank you! We've received your request and will contact you shortly."
                    : 'Enquiry Validated (Frontend Preview)'}
                </h3>

                {!siteConfig.formIntegration.configured ? (
                  <div className="mt-4 max-w-lg rounded-lg border border-[#C8921A]/35 bg-[#FAF8F3] p-4 text-left text-[13.5px] text-[#2B3245] space-y-2">
                    <p className="font-semibold text-[#14213D] flex items-center gap-2">
                      <Info className="h-4 w-4 text-[#9A6A10] shrink-0" />
                      <span>Backend Email / CRM Integration Required</span>
                    </p>
                    <p>
                      Your form input for{' '}
                      <strong className="text-[#14213D]">{values.serviceNeeded}</strong> passed all
                      validation checks. No real email or CRM submission was transmitted because a
                      backend endpoint is not yet connected in{' '}
                      <code className="text-xs text-[#9A6A10]">src/data/siteConfig.ts</code>.
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-[15px] text-[#2B3245] max-w-md">
                    Our consultancy team will review your requirement for{' '}
                    <strong>{values.serviceNeeded}</strong> and respond within 24 hours.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setValues({
                      fullName: '',
                      company: '',
                      phone: '',
                      email: '',
                      serviceNeeded: '',
                      propertyType: '',
                      message: '',
                      consent: false,
                      websiteHoneypot: '',
                    });
                  }}
                  className="mt-7 btn-gold-outline cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {!siteConfig.formIntegration.configured && (
                  <div className="rounded-md bg-[#FAF8F3] border border-[#C8921A]/25 px-4 py-2.5 flex items-start gap-2.5 text-[12px] text-[#2B3245]/85">
                    <Info className="h-4 w-4 text-[#9A6A10] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{siteConfig.formIntegration.notice}</span>
                  </div>
                )}

                {/* Honeypot Spam Trap */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Leave this field empty</label>
                  <input
                    id="website-field"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.websiteHoneypot}
                    onChange={(e) => updateField('websiteHoneypot', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[13px] font-semibold text-[#14213D] mb-1.5"
                    >
                      Full Name <span className="text-[#9A6A10]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Your full name"
                      className={`w-full rounded-md border px-3.5 py-2.5 text-[15px] text-[#14213D] bg-[#FAF8F3]/50 focus:bg-white transition-colors ${
                        errors.fullName
                          ? 'border-red-600'
                          : 'border-[#14213D]/20 focus:border-[#C8921A]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-[13px] font-semibold text-[#14213D] mb-1.5"
                    >
                      Company <span className="text-[#2B3245]/50 font-normal">(optional)</span>
                    </label>
                    <input
                      id="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) => updateField('company', e.target.value)}
                      placeholder="Organisation or property name"
                      className="w-full rounded-md border border-[#14213D]/20 px-3.5 py-2.5 text-[15px] text-[#14213D] bg-[#FAF8F3]/50 focus:bg-white focus:border-[#C8921A] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[13px] font-semibold text-[#14213D] mb-1.5"
                    >
                      Phone / WhatsApp <span className="text-[#9A6A10]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+971 50 000 0000"
                      className={`w-full rounded-md border px-3.5 py-2.5 text-[15px] text-[#14213D] bg-[#FAF8F3]/50 focus:bg-white transition-colors ${
                        errors.phone
                          ? 'border-red-600'
                          : 'border-[#14213D]/20 focus:border-[#C8921A]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[13px] font-semibold text-[#14213D] mb-1.5"
                    >
                      Email Address <span className="text-[#9A6A10]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@company.com"
                      className={`w-full rounded-md border px-3.5 py-2.5 text-[15px] text-[#14213D] bg-[#FAF8F3]/50 focus:bg-white transition-colors ${
                        errors.email
                          ? 'border-red-600'
                          : 'border-[#14213D]/20 focus:border-[#C8921A]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="serviceNeeded"
                      className="block text-[13px] font-semibold text-[#14213D] mb-1.5"
                    >
                      Service Needed <span className="text-[#9A6A10]">*</span>
                    </label>
                    <select
                      id="serviceNeeded"
                      required
                      value={values.serviceNeeded}
                      onChange={(e) => updateField('serviceNeeded', e.target.value)}
                      className={`w-full rounded-md border px-3.5 py-2.5 text-[15px] text-[#14213D] bg-[#FAF8F3]/50 focus:bg-white transition-colors ${
                        errors.serviceNeeded
                          ? 'border-red-600'
                          : 'border-[#14213D]/20 focus:border-[#C8921A]'
                      }`}
                    >
                      <option value="">Select a service...</option>
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Other / Multiple Services">Other / Multiple Services</option>
                    </select>
                    {errors.serviceNeeded && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.serviceNeeded}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="propertyType"
                      className="block text-[13px] font-semibold text-[#14213D] mb-1.5"
                    >
                      Property / Project Type{' '}
                      <span className="text-[#2B3245]/50 font-normal">(optional)</span>
                    </label>
                    <select
                      id="propertyType"
                      value={values.propertyType}
                      onChange={(e) => updateField('propertyType', e.target.value)}
                      className="w-full rounded-md border border-[#14213D]/20 px-3.5 py-2.5 text-[15px] text-[#14213D] bg-[#FAF8F3]/50 focus:bg-white focus:border-[#C8921A] transition-colors"
                    >
                      <option value="">Select property type...</option>
                      {siteConfig.propertyTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[13px] font-semibold text-[#14213D] mb-1.5"
                  >
                    Project Details / Message{' '}
                    <span className="text-[#2B3245]/50 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share your location, timeline or scope summary..."
                    className="w-full rounded-md border border-[#14213D]/20 px-3.5 py-2.5 text-[15px] text-[#14213D] bg-[#FAF8F3]/50 focus:bg-white focus:border-[#C8921A] transition-colors resize-y"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => updateField('consent', e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[#14213D]/30 accent-[#C8921A]"
                    />
                    <span className="text-[13px] leading-relaxed text-[#2B3245]">
                      I agree to be contacted by ISPMC regarding my consultation request.{' '}
                      <span className="text-[#9A6A10]">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    <Send className="h-4 w-4" />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Request'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

