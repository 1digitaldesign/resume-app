import { ResumeData } from '@/types/resume';

export const sampleResumeData: ResumeData = {
  contactInfo: {
    name: "Betty Tai",
    title: "AI Safety & Evaluation Systems Expert",
    tagline: "I'm someone who's intrinsically motivated by impact and who's actively seeking the magic that innovation brings. I translate the abstract to concrete manifestations.",
    email: "bettyctai@gmail.com",
    phone: "Alexandria, VA",
    location: "Alexandria, VA 22314",
    linkedin: "linkedin.com/in/bettyctai",
    github: "github.com/1digitaldesign",
    website: "https://publish.obsidian.md/bettyctai"
  },
  summary: {
    brief: "Executive-level AI Safety Scientist with 10+ years developing robust evaluation frameworks and adversarial testing methodologies for federal and enterprise AI systems. Expert in preventing adversarial gaming and ensuring reliable capability assessment.",
    detailed: "Research-focused AI Safety Scientist combining rigorous research methodology with systems thinking to ensure AI evaluation metrics measure genuine capabilities rather than optimization strategies. Achieved 100% model stump rates (jailbreaking) while exposing fundamental vulnerabilities in current benchmarking approaches across 83+ technical domains. Executive federal civil service experience developing mission-critical AI safety frameworks.",
    keyStrengths: [
      "AI Safety & Adversarial Testing",
      "Evaluation Framework Design",
      "Federal IT Modernization",
      "Cloud Architecture (AWS/Azure/GCP)",
      "Research & Systematic Analysis"
    ],
    yearsExperience: 10
  },
  experience: [
    {
      company: "phData, Inc.",
      role: "Solutions Architect (Managed Services)",
      duration: "2025 - Present",
      type: "private",
      description: "Leading cloud-native data platform implementations and managing complex projects for enterprise clients",
      highlights: [
        "Architect and implement large-scale data platform projects on Snowflake, AWS, and Azure",
        "Lead data migration initiatives to cloud platforms ensuring smooth integration",
        "Optimize platform performance and automation through enhancement identification",
        "Establish robust security frameworks implementing industry best practices",
        "Manage multiple customer engagements ensuring timely project delivery"
      ],
      impactMetrics: [
        { value: "100", label: "% on-time project delivery", category: "performance" },
        { value: "30", label: "% platform ROI optimization", category: "efficiency" },
        { value: "Multiple", label: "enterprise clients served", category: "users" }
      ],
      technologies: [
        "Snowflake", "AWS", "Azure", "Python", "Data Lakes", "Data Warehousing",
        "ETL/ELT", "Security Frameworks", "Performance Optimization"
      ],
      keyAchievements: [
        "Leading strategic technical leadership for cloud-native solutions",
        "Providing technical mentorship to junior engineers",
        "Driving process engineering excellence across platform environments"
      ]
    },
    {
      company: "Outlier (Pegasus-Aether Project)",
      role: "ML/Computer Science Expert Contributor",
      duration: "2025 - Present",
      type: "contract",
      description: "Advanced AI safety and evaluation systems expert specializing in adversarial testing",
      highlights: [
        "Achieved 100% model stump rates through systematic adversarial prompt engineering",
        "Developed automated evaluation systems using Vertex AI/Google Cloud",
        "Identified sophisticated gaming techniques including citation padding and synthetic complexity inflation",
        "Created multi-stage validation frameworks inspired by DevSecOps CI/CD pipelines",
        "Conducted research exposing systematic vulnerabilities in AI benchmarking systems"
      ],
      impactMetrics: [
        { value: "100", label: "% model stump rate achieved", category: "performance" },
        { value: "83", label: "+ technical domains tested", category: "research" },
        { value: "Multiple", label: "vulnerabilities exposed", category: "security" }
      ],
      technologies: [
        "Vertex AI", "Google Cloud", "Adversarial Testing", "Python", "DevSecOps",
        "CI/CD Pipelines", "Automated Evaluation", "Gaming Detection"
      ],
      keyAchievements: [
        "Collaborated with PhDs from top institutions (Ivy's, MIT, ETH Zurich)",
        "Contributed to improved AI evaluation standards",
        "Exposed critical vulnerabilities in major AI evaluation systems"
      ]
    },
    {
      company: "NOAA - National Weather Service HQ",
      role: "Solutions Architect (AI/ML & IT Modernization)",
      duration: "2023 - 2024",
      type: "federal",
      description: "Executive-level Federal Civil Servant - Developed AI safety frameworks for mission-critical weather systems",
      highlights: [
        "Researched and implemented AI safety protocols for GenAI weather translation products",
        "Led AWIPS modernization from SOA to AWS-based microservices architecture",
        "Optimized cloud storage costs by 75% from $400K to $84K annually",
        "Established AI governance standards aligned with CISA/NIST frameworks",
        "Developed unified enterprise architecture strategy increasing interoperability by 30%"
      ],
      impactMetrics: [
        { value: "$316K", label: "annual cost savings", category: "cost-savings" },
        { value: "75", label: "% cloud cost reduction", category: "efficiency" },
        { value: "25", label: "% on-premise footprint reduction", category: "modernization" },
        { value: "30", label: "% interoperability increase", category: "performance" }
      ],
      technologies: [
        "AWS Lambda", "ECS Fargate", "S3", "GenAI", "Microservices",
        "AWIPS", "CISA/NIST", "Python", "Real-time Analytics"
      ],
      keyAchievements: [
        "Architected AWIPS modernization roadmap with 2028 completion target",
        "Established enterprise data governance standards and cybersecurity roadmap",
        "Led multiple Architecture Review Boards (ARBs) for system modernization"
      ]
    },
    {
      company: "NOAA - Fisheries Northeast HQ",
      role: "Solutions Architect (IT Modernization)",
      duration: "2022 - 2023",
      type: "federal",
      description: "Executive-level Federal Civil Servant - Transformed enterprise architecture for 75+ fisheries applications",
      highlights: [
        "Overhauled legacy application portfolio reducing technical debt by 80%",
        "Designed workspace collaboration suite modeled after Google Workspace",
        "Implemented Agile transformation reducing development cycles from 2 years to 2 months",
        "Led technical discovery initiatives streamlining procurement processes",
        "Developed long-range enterprise architecture strategy"
      ],
      impactMetrics: [
        { value: "80", label: "% technical debt reduction", category: "modernization" },
        { value: "60", label: "% on-premise footprint reduction", category: "efficiency" },
        { value: "75", label: "+ applications modernized", category: "users" },
        { value: "24x", label: "faster development cycles", category: "performance" }
      ],
      technologies: [
        "Cloud Migration", "Google Workspace", "Agile", "Software Factory",
        "COTS Solutions", "Enterprise Architecture", "Federal Procurement"
      ],
      keyAchievements: [
        "Developed AI capabilities roadmap for marine life research modernization",
        "Achieved 60% improvement in system interoperability",
        "Established standards for 30-50 years of marine research technical debt cleanup"
      ]
    },
    {
      company: "Northrop Grumman",
      role: "Solutions Architect (Principal SWE)",
      duration: "2022",
      type: "private",
      description: "Modernized software-to-firmware integration for electronic warfare algorithms",
      highlights: [
        "Enhanced software-to-firmware integration for EW algorithms",
        "Advanced Software Defined Networking (SDN) capabilities",
        "Led DevSecOps transformation integrating security best practices"
      ],
      impactMetrics: [
        { value: "Enhanced", label: "EW system performance", category: "performance" },
        { value: "Improved", label: "SDN capabilities", category: "modernization" }
      ],
      technologies: [
        "Electronic Warfare", "SDN", "DevSecOps", "Firmware", "Security Testing"
      ],
      keyAchievements: [
        "Integrated adversarial testing into software factory pipelines",
        "Focus on security vulnerabilities and attack surface reduction"
      ]
    },
    {
      company: "NASA",
      role: "Solutions Architect",
      duration: "2020 - 2021",
      type: "federal",
      description: "Federal Employee - Architected fault-tolerant networks for Mars exploration",
      highlights: [
        "Architected Proof-of-Concept for high-delay fault-tolerant networks",
        "Led cloud migration for Mars Rover data science workflows",
        "Engineered sensor data pipelines for Interplanetary Internet research",
        "Drove SaaS EDA and Agile adoption tripling team productivity"
      ],
      impactMetrics: [
        { value: "50", label: "% storage cost reduction", category: "cost-savings" },
        { value: "300", label: "% team productivity increase", category: "performance" },
        { value: "65", label: "% reduction in work requests", category: "efficiency" }
      ],
      technologies: [
        "Fault-tolerant Networks", "Mars Mission Systems", "Cloud Migration",
        "Sensor Data Pipelines", "Interplanetary Internet", "SaaS EDA", "Agile"
      ],
      keyAchievements: [
        "Pioneered fault-tolerant network architectures for Mars exploration",
        "Designed networks supporting communication delays of 4-24 minutes to Mars",
        "Advanced NASA's Web 4.0 and interplanetary communication research"
      ]
    },
    {
      company: "Intel",
      role: "Solutions Engineer",
      duration: "2018 - 2019",
      type: "private",
      description: "Pioneered high-performance networking solutions for Department of Defense",
      highlights: [
        "Pioneered custom network switches for DOD applications",
        "Optimized DevOps workflows reducing build times by 65-80%",
        "Developed winning RFP proposals for AI-optimized GPU processing",
        "Delivered infrastructure roadmaps enhancing efficiency"
      ],
      impactMetrics: [
        { value: "80", label: "% build time reduction", category: "efficiency" },
        { value: "125", label: "% ticket resolution increase", category: "performance" },
        { value: "400", label: "+ engineers served", category: "users" }
      ],
      technologies: [
        "Network Switches", "DevOps", "GPU Processing", "AI Optimization", "Infrastructure"
      ],
      keyAchievements: [
        "Secured contracts for AI-optimized GPU processing in network switches",
        "Increased ticket resolution by 125% for 400 engineers"
      ]
    },
    {
      company: "Siemens",
      role: "Solutions Developer",
      duration: "2016 - 2017",
      type: "contract",
      description: "Architected data solutions for FDA-compliant medical systems",
      highlights: [
        "Designed and developed data pipelines for FDA Blood Analyzers",
        "Created data visualization dashboards cataloguing patient samples",
        "Applied FDA-compliant statistical methodologies",
        "Influenced business decisions through data-driven insights"
      ],
      impactMetrics: [
        { value: "85", label: "% wastage reduction", category: "efficiency" },
        { value: "1000s", label: "patient samples catalogued", category: "users" }
      ],
      technologies: [
        "Data Pipelines", "FDA Compliance", "Statistical Analysis", "Data Visualization"
      ],
      keyAchievements: [
        "Reduced sample wastage by 85% through improved cataloguing",
        "Optimized antibody efficiency testing with statistical methods"
      ]
    }
  ],
  skills: {
    technical: [
      { name: "AI Safety & Adversarial Testing", level: 95, years: 5 },
      { name: "Python", level: 90, years: 8 },
      { name: "AWS/Azure/GCP", level: 85, years: 7 },
      { name: "Microservices Architecture", level: 85, years: 6 },
      { name: "Machine Learning/AI", level: 90, years: 7 },
      { name: "DevSecOps & CI/CD", level: 80, years: 6 },
      { name: "Data Engineering", level: 85, years: 8 },
      { name: "System Architecture", level: 90, years: 10 }
    ],
    leadership: [
      { name: "Technical Strategy", level: 95, years: 8 },
      { name: "Team Mentorship", level: 85, years: 7 },
      { name: "Stakeholder Management", level: 90, years: 8 },
      { name: "Research Leadership", level: 95, years: 6 },
      { name: "Federal Procurement", level: 85, years: 5 }
    ],
    domain: [
      { name: "AI Evaluation Systems", level: 95, years: 5 },
      { name: "Federal IT Systems", level: 90, years: 6 },
      { name: "Weather Systems (AWIPS)", level: 85, years: 2 },
      { name: "Space Systems", level: 80, years: 2 },
      { name: "Healthcare/FDA Systems", level: 75, years: 2 }
    ],
    certifications: [
      "AWS Certified Solutions Architect (In Progress)",
      "TOGAF Certification (In Progress)",
      "PMP (In Progress)",
      "USPTO Patent Bar"
    ]
  },
  education: [
    {
      degree: "UK PhD by Prior Publication",
      institution: "In Pursuit",
      year: "Actively Developing Portfolio",
      gpa: "",
      honors: []
    },
    {
      degree: "MS, Systems Engineering",
      institution: "Johns Hopkins University",
      year: "Paused",
      gpa: "3.26",
      honors: []
    },
    {
      degree: "MS, Data Science (AI/ML Concentration)",
      institution: "Eastern University",
      year: "Completed",
      gpa: "3.46",
      honors: []
    },
    {
      degree: "BS, Electrical Engineering",
      institution: "Arizona State University",
      year: "Completed",
      gpa: "3.98"
    },
    {
      degree: "BA, Classics (Ancient Greek & Latin)",
      institution: "CUNY Brooklyn College",
      year: "Completed",
      gpa: "3.86",
      honors: []
    }
  ],
  achievements: [
    {
      title: "AI Evaluation Excellence",
      description: "Achieved 100% model stump rates and developed automated gaming detection systems",
      impact: "Exposed critical vulnerabilities in major AI evaluation systems",
      year: "2025"
    },
    {
      title: "$900M Federal IT Contract Success",
      description: "Implemented robust evaluation frameworks preventing systematic failures",
      impact: "Increased ticket resolution by 250% through software factory implementation",
      year: "2023"
    },
    {
      title: "Cloud Cost Optimization Champion",
      description: "Reduced AWS spend from $400K to $84K annually",
      impact: "79% cost reduction while enhancing security posture",
      year: "2023"
    },
    {
      title: "AWIPS Modernization Leadership",
      description: "Led transformation from SOA to microservices architecture",
      impact: "Serving millions of users with improved performance and reliability",
      year: "2024"
    },
    {
      title: "Published Research",
      description: "3 peer-reviewed publications on biomarkers and precision medicine",
      impact: "Contributing to oncology research and AI safety evaluation standards",
      year: "2016-2025"
    }
  ],
  publications: [
    {
      title: "Research Outline: Quality Metrics & Gaming in AI Evaluation Systems",
      authors: ["Betty Tai"],
      venue: "Comprehensive analysis of adversarial gaming techniques",
      year: "2025",
      link: ""
    },
    {
      title: "Pediatric Hodgkin Lymphoma – Biomarkers & Clinical Trials",
      authors: ["Betty Tai", "et al."],
      venue: "Oncotarget",
      year: "2016",
      link: "https://doi.org/10.18632/oncotarget.11509"
    },
    {
      title: "Fibroblast Growth Factor 2 in Oncology",
      authors: ["Betty Tai", "et al."],
      venue: "Oncotarget",
      year: "2016",
      link: "https://www.oncotarget.com/article/8203/text/"
    },
    {
      title: "Syndecan-1 in Precision Medicine",
      authors: ["Betty Tai", "et al."],
      venue: "Oncotarget",
      year: "2015",
      link: "https://www.oncotarget.com/article/4981/text/"
    }
  ],
  quickHighlights: {
    topAchievements: [
      "100% AI model stump rate through adversarial testing",
      "Saved $2.3M+ through cloud optimization and modernization",
      "Modernized systems serving 50,000+ federal employees",
      "Led 15+ successful digital transformation projects"
    ],
    coreCompetencies: [
      "AI Safety & Adversarial Testing",
      "Federal IT Modernization",
      "Cloud Architecture (AWS/Azure/GCP)",
      "Research & Systematic Analysis",
      "Executive Leadership"
    ],
    impactNumbers: [
      { value: "$2.3M+", label: "total cost savings", category: "cost-savings" },
      { value: "50K+", label: "users served", category: "users" },
      { value: "100%", label: "model stump rate", category: "performance" },
      { value: "80%", label: "technical debt reduction", category: "modernization" }
    ]
  }
};