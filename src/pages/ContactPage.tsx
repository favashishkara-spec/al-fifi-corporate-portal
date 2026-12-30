import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useStitchReveal } from '../hooks/useStitchReveal';

const ENQUIRY_TYPES = [
  'Wholesale Pricing',
  'Product Availability',
  'Distribution Enquiry',
  'Supplier Partnership',
  'General Enquiry',
];

export const ContactPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const { search } = useLocation();
  useStitchReveal(pageRef, false);

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState('Wholesale Pricing');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const enquiry = params.get('enquiry');
    const category = params.get('category');

    if (enquiry && ENQUIRY_TYPES.includes(enquiry)) {
      setEnquiryType(enquiry);
    }
    if (category) {
      setMessage((prev) =>
        prev ? prev : `Enquiring about wholesale pricing and availability for: ${category}.`
      );
    }
  }, [search]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Al FiFi Website] ${enquiryType} — ${companyName.trim()}`
    );
    const body = encodeURIComponent(
      `Full Name: ${fullName.trim()}\n` +
        `Company Name: ${companyName.trim()}\n` +
        `Email Address: ${email.trim()}\n` +
        `Phone Number: ${phone.trim()}\n` +
        `Enquiry Type: ${enquiryType}\n\n` +
        `Message:\n${message.trim()}`
    );
    setSubmitted(true);
    window.location.href = `mailto:foodfeefee@gmail.com?subject=${subject}&body=${body}`;
  };

  const base = import.meta.env.BASE_URL;

  return (
    <div ref={pageRef}>
      {/* Contact Header & Bento Form Layout */}
      <section className="py-16 md:py-24 bg-slate-tint">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-3">
              Jeddah Commercial Desk
            </p>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-charcoal mb-4">
              Let&apos;s start a conversation.
            </h1>
            <p className="text-base md:text-lg text-on-surface-variant">
              Connect with our Jeddah commercial team for wholesale pricing, product availability,
              or supplier partnerships across Saudi Arabia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Direct Contact Bento Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-white rounded-2xl border border-border-subtle p-7 flex flex-col gap-3">
                <span className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                  Headquarters
                </span>
                <p className="text-base text-charcoal leading-relaxed">
                  Al FiFi Trading Company Modern Stores
                  <br />
                  King Faisal Street, Al Mahjar District
                  <br />
                  Jeddah, Saudi Arabia
                </p>
                <a
                  href="https://maps.google.com/?q=King+Faisal+Street+Al+Mahjar+District+Jeddah+Saudi+Arabia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-deep-petrol hover:text-primary transition-colors pt-1"
                >
                  <span>View Jeddah Location</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    location_on
                  </span>
                </a>
              </div>

              <div className="bg-white rounded-2xl border border-border-subtle p-7 flex flex-col gap-4">
                <span className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                  Direct Channels
                </span>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="https://wa.me/966530053668"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-base text-charcoal hover:text-primary transition-colors tabular-nums"
                  >
                    <span
                      className="material-symbols-outlined text-deep-petrol text-lg"
                      aria-hidden="true"
                    >
                      chat
                    </span>
                    <span>WhatsApp: +966 53 005 3668</span>
                  </a>
                  <a
                    href="mailto:foodfeefee@gmail.com"
                    className="inline-flex items-center gap-2.5 text-base text-charcoal hover:text-primary transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-deep-petrol text-lg"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <span>foodfeefee@gmail.com</span>
                  </a>
                </div>
                <div className="pt-1">
                  <a
                    href="https://wa.me/966530053668"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-6 py-3 rounded-lg transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      chat
                    </span>
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-border-subtle p-7 flex flex-col gap-3">
                <span className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                  Social Channels
                </span>
                <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-charcoal">
                  <a
                    href="https://www.linkedin.com/company/al-fifi-trading-company/home/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/fifitradingcompany/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.facebook.com/p/Al-FIFI-Trading-CO-61581986474538/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Professional Enquiry Form */}
            <div
              id="enquiry-form"
              className="lg:col-span-7 bg-white border border-border-subtle rounded-2xl p-7 md:p-10"
            >
              <h2 className="text-2xl md:text-3xl font-medium text-charcoal mb-1.5">
                Business Enquiry
              </h2>
              <p className="text-sm md:text-base text-on-surface-variant mb-8 text-balance">
                Complete the form below to prepare an email draft directly to our commercial desk.
              </p>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-charcoal">Full Name</span>
                  <input
                    id="field-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-white border border-border-subtle rounded-lg px-4 py-3 text-sm text-charcoal placeholder:text-on-surface-variant/60 focus:outline-none focus:border-deep-petrol focus:ring-1 focus:ring-deep-petrol"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-charcoal">Company Name</span>
                  <input
                    id="field-company"
                    name="companyName"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Company or retail group"
                    className="w-full bg-white border border-border-subtle rounded-lg px-4 py-3 text-sm text-charcoal placeholder:text-on-surface-variant/60 focus:outline-none focus:border-deep-petrol focus:ring-1 focus:ring-deep-petrol"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-charcoal">Email Address</span>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-white border border-border-subtle rounded-lg px-4 py-3 text-sm text-charcoal placeholder:text-on-surface-variant/60 focus:outline-none focus:border-deep-petrol focus:ring-1 focus:ring-deep-petrol"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-charcoal">Phone Number</span>
                  <input
                    id="field-phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    className="w-full bg-white border border-border-subtle rounded-lg px-4 py-3 text-sm text-charcoal placeholder:text-on-surface-variant/60 focus:outline-none focus:border-deep-petrol focus:ring-1 focus:ring-deep-petrol"
                  />
                </label>

                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-sm font-medium text-charcoal">Enquiry Type</span>
                  <select
                    id="field-type"
                    name="enquiryType"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="w-full bg-white border border-border-subtle rounded-lg px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-deep-petrol focus:ring-1 focus:ring-deep-petrol"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-sm font-medium text-charcoal">Message</span>
                  <textarea
                    id="field-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your product categories, estimated volume, or partnership details..."
                    className="w-full bg-white border border-border-subtle rounded-lg px-4 py-3 text-sm text-charcoal placeholder:text-on-surface-variant/60 focus:outline-none focus:border-deep-petrol focus:ring-1 focus:ring-deep-petrol"
                  />
                </label>

                <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-8 py-3.5 rounded-lg transition-colors"
                  >
                    Open Email Draft
                  </button>
                  <span className="text-xs text-on-surface-variant">
                    Directs to foodfeefee@gmail.com
                  </span>
                </div>
              </form>

              {submitted && (
                <div className="mt-6 p-4 rounded-xl bg-soft-mint text-charcoal border border-primary/20">
                  <p className="text-sm">
                    Your email draft has been prepared for <strong>foodfeefee@gmail.com</strong>.
                    You can also reach our team immediately on{' '}
                    <a
                      href="https://wa.me/966530053668"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-medium"
                    >
                      WhatsApp (+966 53 005 3668)
                    </a>
                    .
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Jeddah Headquarters Visual Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="rounded-2xl overflow-hidden min-h-[260px] md:aspect-[16/7] bg-midnight-teal relative flex items-end">
            <img
              src={`${base}images/stitch/contact/image_1.png`}
              alt="Jeddah, Saudi Arabia headquarters location"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-teal/95 via-midnight-teal/65 to-transparent" />
            <div className="relative z-10 p-6 md:p-10 min-w-0">
              <div className="text-white min-w-0">
                <p className="text-xl md:text-2xl font-medium">
                  Al Mahjar District, King Faisal Street
                </p>
                <p className="text-sm md:text-base text-soft-mint/90">
                  Jeddah, Kingdom of Saudi Arabia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
