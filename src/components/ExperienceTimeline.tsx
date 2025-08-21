'use client';

import { Experience } from '@/types/resume';
import { Building2, Calendar, MapPin, TrendingUp, Users, DollarSign, Award, Code } from 'lucide-react';

interface ExperienceTimelineProps {
  experiences: Experience[];
}

export default function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const getTypeColor = (type: Experience['type']) => {
    switch (type) {
      case 'federal':
        return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'consulting':
        return 'bg-purple-100 border-purple-300 text-purple-800';
      case 'private':
        return 'bg-green-100 border-green-300 text-green-800';
      case 'contract':
        return 'bg-orange-100 border-orange-300 text-orange-800';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getTypeLabel = (type: Experience['type']) => {
    switch (type) {
      case 'federal':
        return 'Federal';
      case 'consulting':
        return 'Consulting';
      case 'private':
        return 'Private';
      case 'contract':
        return 'Contract';
      default:
        return 'Other';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cost-savings':
        return <DollarSign className="w-3 h-3" aria-hidden="true" />;
      case 'users':
        return <Users className="w-3 h-3" aria-hidden="true" />;
      case 'efficiency':
      case 'performance':
        return <TrendingUp className="w-3 h-3" aria-hidden="true" />;
      default:
        return <TrendingUp className="w-3 h-3" aria-hidden="true" />;
    }
  };

  return (
    <div className="space-y-12">
      <div className="text-center mb-12">
        <h2 id="experience-section" className="text-3xl font-bold text-gray-900 mb-4">
          Career Timeline
        </h2>
        <p className="text-gray-700 text-lg">
          Professional journey and key milestones
        </p>
      </div>

      <div className="relative" role="list" aria-label="Professional experience timeline">
        {/* Timeline line - improved contrast */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-rose-600 via-purple-600 to-blue-600 rounded-full shadow-sm" aria-hidden="true"></div>

        {experiences.map((experience, index) => (
          <article 
            key={`${experience.id}-${index}`} 
            className="relative mb-16 last:mb-0"
            role="listitem"
            aria-labelledby={`experience-${index}-title`}
          >
            {/* Timeline dot - improved accessibility */}
            <div 
              className="absolute left-6 w-6 h-6 rounded-full border-4 bg-white border-rose-600 shadow-lg z-10 touch-target" 
              aria-hidden="true"
            >
              {/* Small flower accent */}
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-rose-600 rounded-full opacity-80"></div>
            </div>

            {/* Experience card - better spacing and contrast */}
            <div className="ml-20 bg-white rounded-2xl border border-gray-300 shadow-lg hover:shadow-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-rose-500 focus-within:ring-opacity-50">
              {/* Header - improved contrast */}
              <div className="bg-gradient-to-r from-gray-50 to-rose-50 p-8 rounded-t-2xl border-b border-gray-300">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 id={`experience-${index}-title`} className="text-2xl font-bold text-gray-900 mb-3">
                      {experience.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-6 text-gray-700">
                      <div className="flex items-center space-x-2">
                        <Building2 className="w-5 h-5 text-blue-600" aria-hidden="true" />
                        <span className="font-semibold">{experience.company}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-5 h-5 text-purple-600" aria-hidden="true" />
                        <span>{experience.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-5 h-5 text-green-600" aria-hidden="true" />
                        <span>{experience.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-sm font-semibold border ${getTypeColor(experience.type)}`}>
                    {getTypeLabel(experience.type)}
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-8">
                {/* Impact Metrics - improved contrast and accessibility */}
                {experience.impactMetrics && experience.impactMetrics.length > 0 && (
                  <section aria-labelledby={`impact-${index}-heading`}>
                    <h4 id={`impact-${index}-heading`} className="font-bold text-gray-900 mb-4 flex items-center text-lg">
                      <TrendingUp className="w-5 h-5 mr-3 text-green-600" aria-hidden="true" />
                      Key Impact
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" role="list">
                      {experience.impactMetrics.map((metric, metricIndex) => {
                        const colors = [
                          'bg-rose-100 border-rose-300 text-rose-800',
                          'bg-blue-100 border-blue-300 text-blue-800',
                          'bg-green-100 border-green-300 text-green-800',
                          'bg-purple-100 border-purple-300 text-purple-800'
                        ];
                        const colorClass = colors[metricIndex % colors.length];
                        
                        return (
                          <div
                            key={`${experience.id}-metric-${metricIndex}`}
                            role="listitem"
                            className={`p-4 rounded-xl border-2 text-center hover:shadow-md transition-shadow ${colorClass}`}
                            tabIndex={0}
                            aria-label={`${metric.value} ${metric.label}`}
                          >
                            <div className="flex items-center justify-center mb-2">
                              {getCategoryIcon(metric.category)}
                            </div>
                            <div className="text-xl font-bold mb-1">
                              {metric.value}
                            </div>
                            <div className="text-sm font-semibold">
                              {metric.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Key Achievements - better contrast */}
                {experience.keyAchievements && experience.keyAchievements.length > 0 && (
                  <section aria-labelledby={`achievements-${index}-heading`}>
                    <h4 id={`achievements-${index}-heading`} className="font-bold text-gray-900 mb-4 flex items-center text-lg">
                      <Award className="w-5 h-5 mr-3 text-rose-600" aria-hidden="true" />
                      Key Achievements
                    </h4>
                    <div className="space-y-3" role="list">
                      {experience.keyAchievements.map((achievement, achievementIndex) => (
                        <div
                          key={`${experience.id}-achievement-${achievementIndex}`}
                          role="listitem"
                          className="flex items-start space-x-4 bg-green-50 rounded-xl p-4 border border-green-300 hover:bg-green-100 transition-colors"
                        >
                          <div className="w-2 h-2 bg-green-600 rounded-full mt-3 flex-shrink-0" aria-hidden="true" />
                          <span className="text-sm text-gray-800 leading-relaxed font-medium">
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Highlights - improved typography */}
                <section aria-labelledby={`highlights-${index}-heading`}>
                  <h4 id={`highlights-${index}-heading`} className="font-bold text-gray-900 mb-4 text-lg">
                    Role Highlights
                  </h4>
                  <ul className="space-y-3" role="list">
                    {experience.highlights.map((highlight, highlightIndex) => (
                      <li
                        key={`${experience.id}-highlight-${highlightIndex}`}
                        className="flex items-start space-x-4"
                      >
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0" aria-hidden="true" />
                        <span className="text-sm text-gray-800 leading-relaxed">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Technologies - better contrast and accessibility */}
                {experience.technologies && experience.technologies.length > 0 && (
                  <section aria-labelledby={`technologies-${index}-heading`}>
                    <h4 id={`technologies-${index}-heading`} className="font-bold text-gray-900 mb-4 flex items-center text-lg">
                      <Code className="w-5 h-5 mr-3 text-purple-600" aria-hidden="true" />
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-3" role="list">
                      {experience.technologies.slice(0, 10).map((tech, techIndex) => {
                        const colors = [
                          'bg-blue-100 text-blue-800 border-blue-300',
                          'bg-purple-100 text-purple-800 border-purple-300',
                          'bg-green-100 text-green-800 border-green-300',
                          'bg-orange-100 text-orange-800 border-orange-300',
                          'bg-rose-100 text-rose-800 border-rose-300'
                        ];
                        const colorClass = colors[techIndex % colors.length];
                        
                        return (
                          <span
                            key={`${experience.id}-tech-${techIndex}`}
                            role="listitem"
                            className={`${colorClass} px-4 py-2 rounded-lg text-sm font-semibold border hover:shadow-sm transition-shadow`}
                            tabIndex={0}
                          >
                            {tech}
                          </span>
                        );
                      })}
                      {experience.technologies.length > 10 && (
                        <span className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold border border-gray-300">
                          +{experience.technologies.length - 10} more
                        </span>
                      )}
                    </div>
                  </section>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}