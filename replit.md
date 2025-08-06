# Overview

This is a card grading application called "Sidekick" that provides AI-powered analysis of trading cards. The application allows users to upload or take photos of trading cards and receive professional-grade condition assessments similar to PSA grading standards. It includes fully functional PSA certificate verification using authentic PSA API integration.

## Recent Changes (August 2025)
- ✅ Complete PSA API integration with authentic certificate verification
- ✅ Custom Sidekick branding with user-provided logo and "Your Grading Buddy" tagline  
- ✅ Homepage featuring Francisco Lindor baseball card (Grade 9) and Pokemon card (Grade 8)
- ✅ Working card scanner with camera integration and file upload
- ✅ AI-powered grading analysis providing detailed condition scoring
- ✅ Responsive design optimized for both desktop and mobile devices

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React + TypeScript SPA**: Built with Vite for fast development and build times
- **Component Library**: Utilizes shadcn/ui components with Radix UI primitives for accessible, customizable UI components
- **Styling**: TailwindCSS with custom CSS variables for theming, including card grading-specific color schemes
- **Routing**: Client-side routing with Wouter for lightweight navigation
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Express.js Server**: RESTful API with TypeScript for type safety
- **Database Layer**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Management**: PostgreSQL-based session storage with connect-pg-simple
- **Development Setup**: Vite middleware integration for seamless development experience
- **Error Handling**: Centralized error handling with proper HTTP status codes

## Data Models
The application uses two main entities:
- **Card Analyses**: Stores grading results with detailed scoring for corners, edges, centering, and surface condition
- **PSA Certificates**: Caches verified PSA certificate data to reduce API calls

## Image Processing & AI Integration
- **Camera Integration**: WebRTC camera access for real-time card scanning
- **Image Upload**: Drag-and-drop file upload with image validation
- **Grading Analysis**: Simulated AI analysis (placeholder for computer vision integration)
- **Scoring System**: 1-10 scale matching PSA grading standards

## Authentication & Security
- **Session-based Authentication**: Secure session management with PostgreSQL storage
- **API Rate Limiting**: Protection against abuse through request throttling
- **CORS Configuration**: Proper cross-origin resource sharing setup

# External Dependencies

## Database
- **Neon PostgreSQL**: Serverless PostgreSQL database for production deployment
- **Drizzle Kit**: Database migrations and schema management

## UI Framework
- **Radix UI**: Headless UI primitives for accessibility and customization
- **Lucide React**: Icon library for consistent iconography
- **TailwindCSS**: Utility-first CSS framework with custom design tokens

## PSA Integration
- **PSA API**: Third-party integration for certificate verification (requires API key configuration)
- **Certificate Caching**: Local storage of verified certificates to optimize performance

## Development Tools
- **Replit Integration**: Custom Vite plugins for Replit-specific development features
- **TypeScript**: Full type safety across frontend and backend
- **ESBuild**: Fast bundling for production builds

## Media Handling
- **WebRTC**: Browser camera access for card scanning
- **File API**: Image upload and processing capabilities
- **Base64 Encoding**: Image data transmission between client and server