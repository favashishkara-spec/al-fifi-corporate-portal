import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { COMPANY_CONTACT } from '../data/companyData';
import { useGsapReveal } from '../hooks/useGsapReveal';

const ENQUIRY_TYPES = [
  'Wholesale Pricing',
  'Product Availability',
  'Distribution Enquiry',
  'Supplier Partnership',
  'General Enquiry',
] as const;

export const ContactPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [searchParams] = useSearchParams();

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [draftPrepared, setDraftPrepared] = useState(false);

  useGsapReveal(pageRef);

  useEffect(() => {
    const typeParam = searchParams.get('type');
    const categoryParam = searchParams.get('category');

    if (typeParam && ENQUIRY_TYPES.includes(typeParam as (typeof ENQUIRY_TYPES)[number])) {
      setEnquiryType(typeParam);
    }
    if (categoryParam) {
      setMessage(
        `Hello Al FiFi Trading Company,\n\nWe would like to request wholesale pricing and availability for ${categoryParam}.`
      );
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Al FiFi Website] ${enquiryType} — ${companyName || fullName}`);
    const body = encodeURIComponent(
      `Full Name: ${fullName}\nCompany Name: ${companyName}\nEmail: ${email}\nPhone: ${phone}\nEnquiry Type: ${enquiryType}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${COMPANY_CONTACT.email}?subject=${subject}&body=${body}`;
    setDraftPrepared(true);
  };

  return (
    <div ref={pageRef}>
      {/* Header */}
      <section className="bg-[#F8F7F3] pt-40 pb-16 lg:pt-48 lg:pb-20">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <h1 className="display-hero text-[#172524]">Let's start a conversation.</h1>
            <p className="body-editorial text-[#172524]/75 mt-6 max-w-2xl">
              Connect with our Jeddah headquarters for wholesale pricing, product availability,
              distribution partnerships, or supplier enquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Form & Contact Details */}
      <section className="bg-white section-space">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* Left: Contact Information */}
            <div className="lg:col-span-5 space-y-10" data-reveal>
              <div className="space-y-3 border-t border-[#172524]/15 pt-6">
                <h2 className="label-editorial text-[#009D9A]">Headquarters</h2>
                <address className="not-italic text-[16px] leading-[1.75] text-[#172524]">
                  <p className="font-medium">{COMPANY_CONTACT.name}</p>
                  <p className="text-[#172524]/75">{COMPANY_CONTACT.addressLine1}</p>
                  <p className="text-[#172524]/75">{COMPANY_CONTACT.addressLine2}</p>
                  <p className="text-[#172524]/75">{COMPANY_CONTACT.country}</p>
                </address>
              </div>

              <div className="space-y-4 border-t border-[#172524]/15 pt-6">
                <h2 className="label-editorial text-[#009D9A]">Direct Channels</h2>
                <div className="space-y-3 text-[16px]">
                  <p>
                    <span className="block text-[13px] text-[#172524]/55">WhatsApp</span>
                    <a
                      href={COMPANY_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#003B3B] font-medium hover:text-[#009D9A] transition-colors"
                    >
                      {COMPANY_CONTACT.whatsappDisplay}
                    </a>
                  </p>
                  <p>
                    <span className="block text-[13px] text-[#172524]/55">Email</span>
                    <a
                      href={`mailto:${COMPANY_CONTACT.email}`}
                      className="text-[#003B3B] font-medium hover:text-[#009D9A] transition-colors"
                    >
                      {COMPANY_CONTACT.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-t border-[#172524]/15 pt-6">
                <h2 className="label-editorial text-[#009D9A]">Social Media</h2>
                <div className="flex flex-wrap gap-6 text-[15px] text-[#172524]/80">
                  <a
                    href={COMPANY_CONTACT.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#009D9A] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={COMPANY_CONTACT.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#009D9A] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={COMPANY_CONTACT.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#009D9A] transition-colors"
                  >
                    Facebook
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-[15px] font-medium rounded-[6px] bg-[#009D9A] text-white hover:bg-[#003B3B] transition-colors duration-300"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right: Professional Enquiry Form (email-draft functionality) */}
            <div className="lg:col-span-7" data-reveal>
              <form
                onSubmit={handleSubmit}
                className="bg-[#F8F7F3] p-8 sm:p-12 rounded-[8px] space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-[14px] font-medium text-[#172524] mb-2">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-white border border-[#172524]/15 rounded-[6px] text-[15px] text-[#172524] focus:outline-none focus:border-[#009D9A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="companyName" className="block text-[14px] font-medium text-[#172524] mb-2">
                      Company Name *
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Your company or store"
                      className="w-full px-4 py-3 bg-white border border-[#172524]/15 rounded-[6px] text-[15px] text-[#172524] focus:outline-none focus:border-[#009D9A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-[14px] font-medium text-[#172524] mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 bg-white border border-[#172524]/15 rounded-[6px] text-[15px] text-[#172524] focus:outline-none focus:border-[#009D9A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-[14px] font-medium text-[#172524] mb-2">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="w-full px-4 py-3 bg-white border border-[#172524]/15 rounded-[6px] text-[15px] text-[#172524] focus:outline-none focus:border-[#009D9A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enquiryType" className="block text-[14px] font-medium text-[#172524] mb-2">
                    Enquiry Type
                  </label>
                  <select
                    id="enquiryType"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#172524]/15 rounded-[6px] text-[15px] text-[#172524] focus:outline-none focus:border-[#009D9A]"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[14px] font-medium text-[#172524] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your wholesale requirements, target brands, or distribution enquiry..."
                    className="w-full px-4 py-3 bg-white border border-[#172524]/15 rounded-[6px] text-[15px] text-[#172524] focus:outline-none focus:border-[#009D9A]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium rounded-[6px] bg-[#003B3B] text-white hover:bg-[#009D9A] transition-colors duration-300"
                  >
                    Prepare Email Draft
                  </button>
                  <span className="text-[13px] text-[#172524]/60">
                    Opens your email client addressed to {COMPANY_CONTACT.email}
                  </span>
                </div>

                {draftPrepared && (
                  <p className="text-[14px] text-[#003B3B] bg-[#DFF5F1] px-4 py-3 rounded-[6px]">
                    Your email draft has been prepared for {COMPANY_CONTACT.email}. You can also
                    reach us directly on WhatsApp at {COMPANY_CONTACT.whatsappDisplay}.
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Jeddah Al Mahjar District Location Map */}
          <div className="mt-20 pt-14 border-t border-[#172524]/12" data-reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="label-editorial text-[#009D9A]">Location</p>
                <h2 className="display-secondary text-[#172524] mt-1">
                  Al Mahjar District, Jeddah
                </h2>
              </div>
              <a
                href="https://maps.google.com/?q=King+Faisal+Street+Al+Mahjar+Jeddah+Saudi+Arabia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-medium text-[#003B3B] hover:text-[#009D9A] transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
            <div className="relative w-full h-[360px] rounded-[8px] overflow-hidden border border-[#172524]/10 bg-[#002B2C] text-white">
              {/* Architectural Jeddah & Al Mahjar District location visual */}
              <svg
                viewBox="0 0 1200 360"
                className="w-full h-full object-cover"
                preserveAspectRatio="xMidYMid slice"
                role="img"
                aria-label="Map illustrating Al FiFi Trading Company headquarters on King Faisal Street, Al Mahjar District, Jeddah"
              >
                <rect width="1200" height="360" fill="#002B2C" />
                {/* Red Sea coastline */}
                <path
                  d="M0 0 H290 C275 85, 315 160, 285 245 C265 295, 295 330, 310 360 H0 Z"
                  fill="#003B3B"
                />
                <path
                  d="M290 0 C275 85, 315 160, 285 245 C265 295, 295 330, 310 360"
                  stroke="#009D9A"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                  fill="none"
                />
                {/* Urban arterial grid */}
                <g stroke="#DFF5F1" strokeOpacity="0.1" strokeWidth="1">
                  <line x1="340" y1="80" x2="1200" y2="80" />
                  <line x1="310" y1="180" x2="1200" y2="180" />
                  <line x1="330" y1="275" x2="1200" y2="275" />
                  <line x1="480" y1="0" x2="480" y2="360" />
                  <line x1="680" y1="0" x2="680" y2="360" />
                  <line x1="900" y1="0" x2="900" y2="360" />
                </g>
                {/* King Faisal Street */}
                <path
                  d="M300 220 Q560 190 740 175 T1180 140"
                  stroke="#009D9A"
                  strokeWidth="2.5"
                  strokeOpacity="0.7"
                  fill="none"
                />
                <text
                  x="135"
                  y="185"
                  fill="#DFF5F1"
                  fillOpacity="0.45"
                  fontSize="12"
                  letterSpacing="3"
                  fontFamily="Poppins, sans-serif"
                >
                  RED SEA
                </text>
                <text
                  x="335"
                  y="130"
                  fill="#DFF5F1"
                  fillOpacity="0.55"
                  fontSize="11"
                  letterSpacing="1.5"
                  fontFamily="Poppins, sans-serif"
                >
                  JEDDAH ISLAMIC PORT
                </text>
                <circle cx="315" cy="136" r="4" fill="#009D9A" fillOpacity="0.7" />
                {/* Headquarters Marker */}
                <circle cx="680" cy="180" r="28" fill="#009D9A" fillOpacity="0.18" />
                <circle cx="680" cy="180" r="10" fill="#009D9A" />
                <circle cx="680" cy="180" r="4" fill="#FFFFFF" />
              </svg>

              <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-md bg-[#002B2C]/90 backdrop-blur-sm border border-white/15 rounded-[6px] p-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#DFF5F1]/75">
                  Jeddah Headquarters
                </p>
                <p className="text-[15px] font-medium text-white mt-1">
                  Modern Stores, King Faisal Street
                </p>
                <p className="text-[13px] text-white/75 mt-0.5">
                  Al Mahjar District, Jeddah, Kingdom of Saudi Arabia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
