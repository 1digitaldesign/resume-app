import { ResumeData } from '@/types/resume';
import { Clock, TrendingUp, Users, Award } from 'lucide-react';

interface QuickSummaryProps {
  resumeData: ResumeData;
  onExpand?: () => void;
}

export default function QuickSummary({ resumeData, onExpand }: QuickSummaryProps) {
  const { contactInfo, summary, quickHighlights } = resumeData;
  
  if (!quickHighlights) {
    return null;
  }

  return (
    <section 
      className="relative bg-white rounded-2xl p-8 mb-8 shadow-lg border border-gray-200 overflow-hidden"
      aria-labelledby="quick-summary-heading"
    >
      {/* Subtle corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-rose-100 to-transparent opacity-50 rounded-bl-full" aria-hidden="true" />
      
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="bg-rose-600 text-white p-3 rounded-xl shadow-md" role="img" aria-label="Quick overview icon">
            <Clock className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="quick-summary-heading" className="text-2xl font-bold text-gray-900">
              Quick Overview
            </h2>
            <p className="text-sm text-gray-700">
              Essential highlights at a glance
            </p>
          </div>
        </div>
        <div className="bg-gray-100 px-4 py-2 rounded-full border border-gray-300">
          <span className="text-sm font-medium text-gray-700">
            ~60 sec read
          </span>
        </div>
      </div>

      {/* Core Summary */}
      <div className="relative z-10 mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-3">
          {contactInfo.name} - {contactInfo.title}
        </h3>
        <p className="text-gray-800 leading-relaxed text-base">
          {summary.brief}
        </p>
      </div>

      {/* Key Numbers Grid - Fixed contrast and spacing */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 mb-8" role="list" aria-label="Key metrics">
        {quickHighlights.impactNumbers.map((metric, index) => {
          const colors = [
            'bg-rose-50 border-rose-300 text-rose-800',
            'bg-purple-50 border-purple-300 text-purple-800',
            'bg-blue-50 border-blue-300 text-blue-800',
            'bg-green-50 border-green-300 text-green-800'
          ];
          const colorClass = colors[index % colors.length];
          
          return (
            <div
              key={index}
              role="listitem"
              className={`${colorClass} p-4 rounded-xl border-2 text-center hover:shadow-md transition-all duration-200 focus-within:ring-2 focus-within:ring-rose-500 focus-within:ring-opacity-50`}
              tabIndex={0}
              aria-label={`${metric.value} ${metric.label}`}
            >
              <div className="text-2xl font-bold mb-1">
                {metric.value}
              </div>
              <div className="text-sm font-medium">
                {metric.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Top Achievements - Better contrast and spacing */}
      <div className="relative z-10 mb-8">
        <h4 className="font-bold text-gray-900 mb-4 flex items-center">
          <Award className="w-5 h-5 mr-3 text-rose-600" aria-hidden="true" />
          Key Achievements
        </h4>
        <div className="grid md:grid-cols-2 gap-4" role="list">
          {quickHighlights.topAchievements.slice(0, 4).map((achievement, index) => (
            <div
              key={index}
              role="listitem"
              className="flex items-start space-x-3 bg-gray-50 p-4 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors"
            >
              <div className="w-2 h-2 bg-rose-600 rounded-full mt-2 flex-shrink-0" aria-hidden="true" />
              <span className="text-sm text-gray-800 leading-relaxed">
                {achievement}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Core Competencies - Better contrast */}
      <div className="relative z-10 mb-8">
        <h4 className="font-bold text-gray-900 mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-3 text-purple-600" aria-hidden="true" />
          Core Competencies
        </h4>
        <div className="flex flex-wrap gap-3" role="list">
          {quickHighlights.coreCompetencies.map((competency, index) => {
            const colors = [
              'bg-purple-100 text-purple-800 border-purple-300',
              'bg-blue-100 text-blue-800 border-blue-300',
              'bg-rose-100 text-rose-800 border-rose-300',
              'bg-green-100 text-green-800 border-green-300',
              'bg-orange-100 text-orange-800 border-orange-300'
            ];
            const colorClass = colors[index % colors.length];
            
            return (
              <span
                key={index}
                role="listitem"
                className={`${colorClass} px-3 py-2 rounded-lg text-sm font-medium border hover:shadow-sm transition-shadow`}
                tabIndex={0}
              >
                {competency}
              </span>
            );
          })}
        </div>
      </div>

      {/* Experience Summary - Better contrast and touch targets */}
      <div className="relative z-10 bg-gray-50 p-6 rounded-lg border border-gray-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-rose-600" aria-hidden="true" />
              <span className="text-sm font-medium text-gray-800">
                {summary.yearsExperience}+ Years Experience
              </span>
            </div>
            <div className="text-sm text-gray-700">
              Federal & Private Sector
            </div>
          </div>
          {onExpand && (
            <button
              onClick={onExpand}
              className="bg-rose-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-opacity-50 transition-colors"
              aria-label="View detailed resume information"
            >
              View Full Details
            </button>
          )}
        </div>
      </div>
    </section>
  );
}