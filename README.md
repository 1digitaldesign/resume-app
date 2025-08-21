# Interactive Resume App

A Next.js TypeScript application designed to make understanding a resume easy within 60 seconds. Features a modern, scannable interface with interactive components optimized for quick comprehension.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- **60-Second Overview** - Quick summary with key highlights and metrics
- **Interactive Timeline** - Visual career progression with impact metrics
- **Skills Matrix** - Comprehensive technical and leadership capabilities
- **Impact Metrics** - Quantifiable achievements and results
- **Mobile Responsive** - Optimized for all devices
- **Dark Mode Support** - Automatic theme adaptation

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom gradients and animations
- **Icons**: Lucide React
- **Deployment**: Vercel

## Project Structure

```
src/
├── app/
│   ├── globals.css    # Global styles and Tailwind config
│   ├── layout.tsx     # Root layout with metadata
│   └── page.tsx       # Main application page
├── components/
│   ├── Navigation.tsx      # Sidebar navigation with sections
│   ├── QuickSummary.tsx    # 60-second overview component
│   ├── About.tsx           # Personal summary and contact info
│   ├── ExperienceTimeline.tsx # Career timeline with metrics
│   ├── SkillsMatrix.tsx    # Skills visualization
│   ├── ImpactMetrics.tsx   # Achievements and numbers
│   └── Education.tsx       # Academic background
├── lib/
│   └── resume-parser.ts    # Resume data processing utilities
├── types/
│   └── resume.ts           # TypeScript interfaces and types
└── data/
    └── resume-content.ts   # Sample resume data (Betty Tai)
```

## Key Components

### QuickSummary
- Designed for 60-second scanning
- Key metrics, achievements, and competencies
- Expandable to detailed view

### ExperienceTimeline
- Visual timeline of career progression
- Impact metrics for each role
- Technology tags and achievements

### SkillsMatrix
- Technical, leadership, and domain expertise
- Skill level indicators with experience years
- Core competencies highlighted

### ImpactMetrics
- Quantifiable achievements and results
- Cost savings, efficiency gains, user impact
- Visual categorization of metrics

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check