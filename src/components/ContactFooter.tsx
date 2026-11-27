import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { NAV_ITEMS, SERVICES_LIST, SITE_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './Reveal';

interface ContactFooterProps {
  selectedService: string;
  onNavigate: (sectionId: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactFooter: React.FC<ContactFooterProps> = ({
  selectedService,
  onNavigate,
}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    service: selectedService || SERVICES_LIST[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please select a service.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues({
        name: '',
        email: '',
        service: SERVICES_LIST[0].title,
        message: '',
      });
    }
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#0B1F3A] text-[#F7F5F0] pt-16 sm:pt-20 pb-10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Information Column */}
          <Reveal className="lg:col-span-5">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C9A24B] mb-2">
              GET IN TOUCH
            </p>
            <h2
              className="text-[32px] sm:text-[40px] font-bold text-[#F7F5F0] leading-[1.15]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Start a conversation
            </h2>
            <p className="mt-3 text-[16px] text-[#B8C2D9] leading-[1.6]">
              Share your requirements and we will get back to you with a clear plan.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone size={20} className="text-[#C9A24B] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-[13px] uppercase tracking-[0.1em] text-[#B8C2D9]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="text-[16px] font-semibold text-[#F7F5F0] hover:text-[#C9A24B] transition-colors"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail size={20} className="text-[#C9A24B] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-[13px] uppercase tracking-[0.1em] text-[#B8C2D9]">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-[16px] font-semibold text-[#F7F5F0] hover:text-[#C9A24B] transition-colors"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin size={20} className="text-[#C9A24B] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-[13px] uppercase tracking-[0.1em] text-[#B8C2D9]">
                    Location
                  </p>
                  <p className="text-[16px] font-semibold text-[#F7F5F0]">
                    {SITE_INFO.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock size={20} className="text-[#C9A24B] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-[13px] uppercase tracking-[0.1em] text-[#B8C2D9]">
                    Business Hours
                  </p>
                  <p className="text-[16px] font-semibold text-[#F7F5F0]">
                    {SITE_INFO.businessHours}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Form Column */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="bg-[#081529] border border-[#F7F5F0]/15 rounded-[6px] p-6 sm:p-8">
              {submitted ? (
                <div
                  role="status"
                  className="py-8 text-center flex flex-col items-center"
                >
                  <CheckCircle2
                    size={36}
                    className="text-[#C9A24B] mb-3"
                    aria-hidden="true"
                  />
                  <h3
                    className="text-[22px] font-bold text-[#F7F5F0]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Inquiry received
                  </h3>
                  <p className="mt-2 text-[15px] text-[#B8C2D9] max-w-[420px]">
                    Thank you for contacting Qorvexa IT Advisor. Our team will respond during business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-5 py-2.5 text-[14px] font-semibold text-[#0B1F3A] bg-[#C9A24B] hover:bg-[#B89038] rounded-[6px] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[14px] font-medium text-[#F7F5F0] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your name"
                        className={`w-full px-3.5 py-2.5 bg-[#0B1F3A] text-[#F7F5F0] placeholder-[#B8C2D9]/50 text-[15px] rounded-[6px] border ${
                          errors.name
                            ? 'border-[#C9A24B]'
                            : 'border-[#F7F5F0]/20 focus:border-[#C9A24B]'
                        } outline-none transition-colors`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#C9A24B]"
                        >
                          <AlertCircle size={14} aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[14px] font-medium text-[#F7F5F0] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@company.com"
                        className={`w-full px-3.5 py-2.5 bg-[#0B1F3A] text-[#F7F5F0] placeholder-[#B8C2D9]/50 text-[15px] rounded-[6px] border ${
                          errors.email
                            ? 'border-[#C9A24B]'
                            : 'border-[#F7F5F0]/20 focus:border-[#C9A24B]'
                        } outline-none transition-colors`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#C9A24B]"
                        >
                          <AlertCircle size={14} aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[14px] font-medium text-[#F7F5F0] mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'contact-service-error' : undefined}
                      className="w-full px-3.5 py-2.5 bg-[#0B1F3A] text-[#F7F5F0] text-[15px] rounded-[6px] border border-[#F7F5F0]/20 focus:border-[#C9A24B] outline-none transition-colors"
                    >
                      {SERVICES_LIST.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                    {errors.service && (
                      <p
                        id="contact-service-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#C9A24B]"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[14px] font-medium text-[#F7F5F0] mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Briefly describe what you want to build..."
                      className={`w-full px-3.5 py-2.5 bg-[#0B1F3A] text-[#F7F5F0] placeholder-[#B8C2D9]/50 text-[15px] rounded-[6px] border resize-y ${
                        errors.message
                          ? 'border-[#C9A24B]'
                          : 'border-[#F7F5F0]/20 focus:border-[#C9A24B]'
                      } outline-none transition-colors`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#C9A24B]"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 text-[15px] font-semibold text-[#0B1F3A] bg-[#C9A24B] hover:bg-[#B89038] rounded-[6px] transition-colors duration-150 cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#F7F5F0]/12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <BrandLogo />
            <p className="text-[14px] text-[#B8C2D9]">{SITE_INFO.location}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-[14px] text-[#B8C2D9] hover:text-[#C9A24B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-[14px] text-[#B8C2D9]">{SITE_INFO.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
