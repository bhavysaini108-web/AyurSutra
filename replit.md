# Overview

This is a Panchakarma Care Management System, a modern web application designed to streamline the scheduling, patient management, and delivery of traditional Ayurvedic Panchakarma therapies. The system blends traditional Panchakarma authenticity with modern healthcare IT efficiency, featuring automated therapy scheduling, real-time progress tracking, patient feedback systems, and comprehensive reporting capabilities. Built as part of the SIH 2025 competition, it aims to enhance therapy delivery and documentation for practitioners while providing an intuitive experience for patients.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern component-based UI using React 18+ with TypeScript for type safety
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Router**: Lightweight client-side routing solution
- **TanStack React Query**: Server state management with caching, synchronization, and background updates
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Shadcn/ui Components**: Pre-built, accessible UI components with Radix UI primitives
- **React Hook Form**: Efficient form handling with Zod schema validation

## Backend Architecture
- **Express.js**: RESTful API server with TypeScript
- **Type-safe API Design**: Shared schema definitions between frontend and backend
- **In-memory Storage**: Mock storage implementation for development (designed to be easily swapped with database)
- **Session Management**: Built-in session handling with conflict detection
- **Validation Layer**: Zod schema validation for all API endpoints

## Data Layer
- **Drizzle ORM**: Type-safe SQL ORM configured for PostgreSQL
- **PostgreSQL Database**: Production-ready relational database (via environment configuration)
- **Neon Serverless**: Cloud PostgreSQL provider integration
- **Schema-first Design**: Centralized schema definitions in `/shared` directory

## Key Features Implementation
- **Automated Scheduling**: Conflict detection and prevention logic
- **Patient Management**: Complete CRUD operations with medical history tracking
- **Therapy Types**: Configurable therapy definitions with duration and pricing
- **Treatment Plans**: Multi-session therapy planning and progress tracking
- **Feedback System**: Patient feedback collection with mood and rating systems
- **Notification System**: Built-in notification infrastructure
- **Progress Visualization**: Chart components for tracking patient improvement
- **Real-time Updates**: React Query provides automatic UI updates when data changes

## Design Patterns
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Type Safety**: End-to-end TypeScript with shared type definitions
- **Component Composition**: Reusable UI components following atomic design principles
- **Server-side Validation**: All inputs validated on both client and server
- **Error Boundaries**: Comprehensive error handling throughout the application
- **Responsive Design**: Mobile-first approach with adaptive layouts

# External Dependencies

## Frontend Dependencies
- **UI Framework**: React, Radix UI primitives for accessibility
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Hookform Resolvers
- **Styling**: Tailwind CSS, Class Variance Authority for component variants
- **Date Handling**: Date-fns for date manipulation and formatting
- **Icons**: Lucide React icon library
- **Carousel**: Embla Carousel for image/content carousels

## Backend Dependencies
- **Runtime**: Node.js with tsx for TypeScript execution
- **Database**: Neon Database (PostgreSQL), Drizzle ORM
- **Validation**: Zod for schema validation and type inference
- **Build Tools**: ESBuild for production builds, Vite for development

## Development Tools
- **Build System**: Vite with React plugin and runtime error overlay
- **Database Migrations**: Drizzle Kit for schema management
- **Session Storage**: Connect-pg-simple for PostgreSQL session storage
- **Development**: Replit integration with Cartographer plugin

## Production Considerations
- Database migrations are managed through Drizzle Kit
- Environment-based configuration for database connections
- Session management ready for PostgreSQL backend
- Built-in conflict resolution for therapy scheduling
- Comprehensive error handling and logging