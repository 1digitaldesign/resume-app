import { SkillCategory, Skill, SkillsData } from '@/types/resume';
import { Code, Users, Brain, Award, Star, Calendar } from 'lucide-react';

interface SkillsMatrixProps {
  skills: SkillCategory[] | SkillsData;
}

export default function SkillsMatrix({ skills }: SkillsMatrixProps) {
  // Handle both possible data structures
  const skillCategories: SkillCategory[] = Array.isArray(skills) ? skills : [
    {
      category: 'technical' as const,
      skills: skills.technical || []
    },
    {
      category: 'leadership' as const,
      skills: skills.leadership || []
    },
    {
      category: 'domain' as const,
      skills: skills.domain || []
    },
    {
      category: 'certifications' as const,
      skills: (skills.certifications || []).map(cert => ({
        name: cert,
        level: 'advanced' as const,
        category: 'certifications'
      }))
    }
  ].filter(cat => cat.skills.length > 0);

  const getCategoryIcon = (category: SkillCategory['category']) => {
    switch (category) {
      case 'technical':
        return <Code className="w-5 h-5" />;
      case 'leadership':
        return <Users className="w-5 h-5" />;
      case 'domain':
        return <Brain className="w-5 h-5" />;
      case 'certifications':
        return <Award className="w-5 h-5" />;
      default:
        return <Star className="w-5 h-5" />;
    }
  };

  const getCategoryTitle = (category: SkillCategory['category']) => {
    switch (category) {
      case 'technical':
        return 'Technical Skills';
      case 'leadership':
        return 'Leadership & Management';
      case 'domain':
        return 'Domain Expertise';
      case 'certifications':
        return 'Certifications';
      default:
        return 'Skills';
    }
  };

  const getLevelColor = (level: Skill['level']) => {
    switch (level) {
      case 'expert':
        return 'bg-gradient-to-r from-rose-600 to-rose-700';
      case 'advanced':
        return 'bg-gradient-to-r from-purple-600 to-purple-700';
      case 'intermediate':
        return 'bg-gradient-to-r from-blue-600 to-blue-700';
      case 'beginner':
        return 'bg-gradient-to-r from-green-600 to-green-700';
      default:
        return 'bg-gray-400';
    }
  };

  const getLevelWidth = (level: Skill['level']) => {
    switch (level) {
      case 'expert':
        return 'w-full';
      case 'advanced':
        return 'w-3/4';
      case 'intermediate':
        return 'w-1/2';
      case 'beginner':
        return 'w-1/4';
      default:
        return 'w-1/4';
    }
  };

  const getLevelDots = (level: Skill['level']) => {
    switch (level) {
      case 'expert': return 5;
      case 'advanced': return 4;
      case 'intermediate': return 3;
      case 'beginner': return 2;
      default: return 1;
    }
  };

  // Group core skills for featured section
  const coreSkills = skillCategories
    .flatMap(cat => cat.skills)
    .filter(skill => skill.isCore)
    .sort((a, b) => (b.yearsExperience || 0) - (a.yearsExperience || 0));

  return (
    <div className="space-y-12">
      {/* Core Skills Highlight */}
      {coreSkills.length > 0 && (
        <section className="bg-white rounded-2xl p-8 border border-gray-300 relative overflow-hidden shadow-lg" aria-labelledby="core-skills-heading">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-rose-100 to-transparent opacity-50 rounded-bl-full" aria-hidden="true" />
          <h3 id="core-skills-heading" className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <Star className="w-6 h-6 mr-3 text-rose-600" aria-hidden="true" />
            Core Competencies
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {coreSkills.slice(0, 10).map((skill, index) => {
              const colors = [
                'bg-rose-100 border-rose-300 text-rose-800',
                'bg-purple-100 border-purple-300 text-purple-800',
                'bg-blue-100 border-blue-300 text-blue-800',
                'bg-green-100 border-green-300 text-green-800',
                'bg-orange-100 border-orange-300 text-orange-800'
              ];
              const colorClass = colors[index % colors.length];
              
              return (
                <div
                  key={index}
                  className={`${colorClass} p-4 rounded-xl border-2 text-center hover:shadow-md transition-all duration-200 focus-within:ring-2 focus-within:ring-rose-500 focus-within:ring-opacity-50`}
                  tabIndex={0}
                  role="article"
                  aria-label={`${skill.name} skill level ${skill.level}`}
                >
                  <div className="font-bold text-sm mb-3">
                    {skill.name}
                  </div>
                  <div className="flex items-center justify-center space-x-1 mb-3" aria-label={`Skill level: ${skill.level}`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i < getLevelDots(skill.level)
                            ? 'bg-current'
                            : 'bg-gray-300'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {skill.yearsExperience && (
                    <div className="text-xs opacity-80 flex items-center justify-center">
                      <Calendar className="w-3 h-3 mr-1" aria-hidden="true" />
                      <span>{skill.yearsExperience} years</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Skills by Category */}
      <div className="grid gap-8">
        {skillCategories.map((category, categoryIndex) => {
          const categoryColors = [
            { bg: 'bg-gradient-to-r from-rose-600 to-rose-700', text: 'text-white' },
            { bg: 'bg-gradient-to-r from-purple-600 to-purple-700', text: 'text-white' },
            { bg: 'bg-gradient-to-r from-blue-600 to-blue-700', text: 'text-white' },
            { bg: 'bg-gradient-to-r from-green-600 to-green-700', text: 'text-white' }
          ];
          const categoryColor = categoryColors[categoryIndex % categoryColors.length];
          
          return (
            <section
              key={categoryIndex}
              className="bg-white rounded-2xl border border-gray-300 overflow-hidden shadow-lg"
              aria-labelledby={`category-${categoryIndex}-heading`}
            >
              {/* Category Header */}
              <div className={`${categoryColor.bg} p-6`}>
                <div className="flex items-center space-x-4">
                  <div className={categoryColor.text} aria-hidden="true">
                    {getCategoryIcon(category.category)}
                  </div>
                  <div>
                    <h3 id={`category-${categoryIndex}-heading`} className={`text-2xl font-bold ${categoryColor.text}`}>
                      {getCategoryTitle(category.category)}
                    </h3>
                    <p className={`${categoryColor.text} opacity-90 text-sm`}>
                      {category.skills.length} skills
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="p-6">
                <div className="grid gap-6">
                  {category.skills.map((skill, skillIndex) => (
                    <article
                      key={skillIndex}
                      className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-300 hover:shadow-md transition-all duration-200 focus-within:ring-2 focus-within:ring-rose-500 focus-within:ring-opacity-50"
                      tabIndex={0}
                      aria-label={`${skill.name} - ${skill.level} level`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <span className="font-bold text-gray-900 text-lg">
                              {skill.name}
                            </span>
                            {skill.isCore && (
                              <Star className="w-4 h-4 text-rose-600 fill-current" aria-label="Core skill" />
                            )}
                            <span className="text-xs bg-white text-gray-700 px-3 py-1 rounded-full border border-gray-300 font-medium">
                              {skill.category}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className="text-sm font-semibold text-gray-800 capitalize px-4 py-2 bg-white rounded-full border border-gray-300">
                              {skill.level}
                            </span>
                            {skill.yearsExperience && (
                              <div className="text-sm text-gray-700 flex items-center bg-white px-4 py-2 rounded-full border border-gray-300 font-medium">
                                <Calendar className="w-4 h-4 mr-2" aria-hidden="true" />
                                <span>{skill.yearsExperience} years</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* Skill Level Bar with better contrast */}
                        <div className="w-full bg-gray-300 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full ${getLevelColor(skill.level)} ${getLevelWidth(skill.level)} transition-all duration-500`}
                            role="progressbar"
                            aria-valuenow={getLevelDots(skill.level)}
                            aria-valuemin={1}
                            aria-valuemax={5}
                            aria-label={`${skill.name} proficiency: ${skill.level}`}
                          />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Skills Summary */}
      <section className="bg-white rounded-2xl p-8 border border-gray-300 shadow-lg" aria-labelledby="skills-summary-heading">
        <h3 id="skills-summary-heading" className="text-2xl font-bold text-gray-900 mb-8">
          Skills Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const expertSkills = category.skills.filter(s => s.level === 'expert').length;
            const advancedSkills = category.skills.filter(s => s.level === 'advanced').length;
            const totalSkills = category.skills.length;
            
            const colors = [
              'bg-rose-100 border-rose-300 text-rose-800',
              'bg-purple-100 border-purple-300 text-purple-800',
              'bg-blue-100 border-blue-300 text-blue-800',
              'bg-green-100 border-green-300 text-green-800'
            ];
            const colorClass = colors[index % colors.length];
            
            return (
              <div 
                key={index} 
                className={`text-center p-6 rounded-xl border-2 ${colorClass} hover:shadow-md transition-shadow`}
                tabIndex={0}
                role="article"
                aria-label={`${getCategoryTitle(category.category)} summary`}
              >
                <div className="text-3xl font-bold mb-2">
                  {totalSkills}
                </div>
                <div className="text-sm font-bold mb-2">
                  {getCategoryTitle(category.category)}
                </div>
                <div className="text-xs opacity-80">
                  {expertSkills} expert • {advancedSkills} advanced
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}