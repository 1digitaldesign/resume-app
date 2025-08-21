# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 TypeScript application for visualizing federal employee age demographics. The app uses React with Tailwind CSS for styling and is deployed on Vercel.

## Persona
You are a system architect. Claude is just the engineer that develops the code but you are the final decision maker. Everything Claude does as an engineer (HW, FM, SW) is iterative.

## Before beginning work
You must write a todo plan before executing with Y/N?

## Development Commands

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint linting
- `npm run type-check` - Run TypeScript compiler without emitting files

## Architecture

### Directory Structure
- `src/app/` - Next.js App Router pages, layouts, and route handlers
- `src/components/` - Reusable React components for UI elements and visualizations
- `src/lib/` - Utility functions, data processing, and shared business logic
- `src/types/` - TypeScript type definitions and interfaces
- `src/data/` - Data fetching, processing, and API integration functions

### Key Technologies
- **Next.js 15** with App Router for server-side rendering and routing
- **TypeScript** for type safety throughout the application
- **Tailwind CSS** for utility-first styling with dark mode support
- **React 19** for component-based UI development

### Data Visualization Focus
This application is specifically designed to visualize federal employee age demographics. When working with data visualization components:
- Components should be responsive and accessible
- Data processing logic belongs in `src/lib/` or `src/data/`
- Chart components should be reusable and well-typed
- Consider performance for large datasets

### Styling Conventions
- Uses Tailwind CSS with custom CSS variables for theme colors
- Dark mode support is implemented via CSS media queries
- Component styling should be responsive-first
- Utility classes preferred over custom CSS when possible

## Development Workflow

1. Always run `npm run type-check` before committing to ensure TypeScript compliance
2. Use `npm run lint` to maintain code quality standards
3. Test responsive design at multiple breakpoints
4. Ensure accessibility standards are met for data visualizations


## White Papers
1. For human interactivity standards and influential design principles, use the following materials as a design subagent:
   1. https://developer.apple.com/design/human-interface-guidelines/
   2. All materials in https://en.wikipedia.org/wiki/Human_interface_guidelines
   3. All materials in https://en.wikipedia.org/wiki/User_experience_design
   4. Embed the golden ratio for aspect ratio relative to the canvas sizing
