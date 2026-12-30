import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_CONTACT } from '../data/companyData';

interface EnquiryClosingProps {
  headline?: string;
  description?: string;
}

export const EnquiryClosing: React.FC<EnquiryClosingProps> = ({
  headline = "Let's work together.",
  description = "Whether you're looking for wholesale supply or introducing your brand to the Saudi market, our team is ready to discuss your requirements.",
}) => {
  return (
    <section className="relative bg-[#003B3B] text-white overflow-hidden section-space">
      {/* Subtle 3D embossed FiFi emblem accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[380px] h-[380px] lg:w-[520px] lg:h-[520px] opacity-20 mix-blend-lighten"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/fifi-embossed-3d.jpg`}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="relative z-10 container-editorial">
        <div className="max-w-3xl">
          <h2 className="display-hero text-white">{headline}</h2>
          <p className="body-editorial text-[#DFF5F1]/85 mt-6 max-w-2xl">{description}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium rounded-[6px] bg-white text-[#002B2C] hover:bg-[#DFF5F1] transition-colors duration-300"
            >
              Request a Quote
            </Link>
            <a
              href={COMPANY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium rounded-[6px] border border-white/30 text-white hover:bg-white/10 transition-colors duration-300"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
