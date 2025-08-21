import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import QuickSummary from '@/components/QuickSummary';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import SkillsMatrix from '@/components/SkillsMatrix';
import Education from '@/components/Education';
import { sampleResumeData } from '@/data/resume-content';

export const metadata: Metadata = {
  title: 'Professional Portfolio | Resume',
  description: 'Professional portfolio showcasing experience, skills, and achievements.',
  openGraph: {
    title: 'Professional Portfolio',
    description: 'Explore my professional journey and technical expertise',
    type: 'website',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50"
      >
        Skip to main content
      </a>

      <main id="main-content">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
          <div className="max-w-4xl mx-auto px-6">
            <HeroSection contactInfo={sampleResumeData.contactInfo} />
          </div>
        </section>

        {/* Quick Summary */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <QuickSummary resumeData={sampleResumeData} />
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="experience" className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <ExperienceTimeline experiences={sampleResumeData.experience} />
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Skills & Expertise
              </h2>
              <p className="text-gray-700 text-lg">
                Technical capabilities and core competencies
              </p>
            </div>
            <SkillsMatrix skills={sampleResumeData.skills} />
          </div>
        </section>

        {/* Education */}
        <section id="education" className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <Education education={sampleResumeData.education} />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Connect?
            </h2>
            <p className="text-lg mb-8">
              Let&apos;s discuss how we can work together to achieve your goals.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${sampleResumeData.contactInfo.email}`}
                className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all duration-200"
              >
                Contact Me
              </a>
              {sampleResumeData.contactInfo.linkedin && (
                <a
                  href={sampleResumeData.contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all duration-200"
                >
                  LinkedIn Profile
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}