import React from 'react';
import { ContactInfo } from '@/types/resume';

interface HeroSectionProps {
  contactInfo: ContactInfo;
  className?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  contactInfo,
  className = ''
}) => {
  return (
    <header 
      className={`relative h-full flex items-center justify-center overflow-hidden ${className}`}
      role="banner"
      aria-label="Site header with contact information"
    >
      {/* Subtle hexagon accents */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute opacity-5"
            style={{
              left: `${20 + i * 30}%`,
              top: `${20 + i * 20}%`,
            }}
          >
            <svg width="40" height="40" viewBox="0 0 100 100" aria-hidden="true">
              <polygon
                points="50,5 93.3,25 93.3,75 50,95 6.7,75 6.7,25"
                fill="currentColor"
                className="text-rose-600"
                opacity="0.3"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Very subtle gradient background with proper contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-white to-rose-50 opacity-60" />
      
      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Compact profile section */}
        <div className="flex items-center justify-center space-x-6 mb-6">
          <div 
            className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-600 to-rose-700 p-0.5 shadow-lg"
            role="img"
            aria-label={`Profile picture placeholder for ${contactInfo.name}`}
          >
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <span className="text-lg font-bold text-rose-700" aria-hidden="true">
                {contactInfo.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
          </div>
          <div className="text-left">
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">
              {contactInfo.name}
            </h1>
            <p className="text-rose-700 font-semibold text-lg">
              {contactInfo.title}
            </p>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-gray-700 max-w-2xl mx-auto mb-6 text-lg leading-relaxed">
          {contactInfo.tagline}
        </p>

        {/* Contact info with proper accessibility */}
        <address className="flex flex-wrap justify-center gap-4 text-base text-gray-700 not-italic">
          <span className="flex items-center gap-2">
            <span className="text-rose-600" aria-hidden="true">📍</span>
            <span>{contactInfo.location}</span>
          </span>
          <span className="text-gray-400" aria-hidden="true">•</span>
          <a 
            href={`mailto:${contactInfo.email}`}
            className="flex items-center gap-2 text-rose-700 hover:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-opacity-50 rounded px-2 py-1 transition-colors"
            aria-label={`Send email to ${contactInfo.email}`}
          >
            <span className="text-rose-600" aria-hidden="true">✉️</span>
            <span>{contactInfo.email}</span>
          </a>
          {contactInfo.linkedin && (
            <>
              <span className="text-gray-400" aria-hidden="true">•</span>
              <a 
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-rose-700 hover:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-opacity-50 rounded px-2 py-1 transition-colors"
                aria-label="View LinkedIn profile (opens in new tab)"
              >
                <span className="text-rose-600" aria-hidden="true">💼</span>
                <span>LinkedIn</span>
              </a>
            </>
          )}
        </address>
      </div>
    </header>
  );
};

export default HeroSection;