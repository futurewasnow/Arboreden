# Arbor Eden - Costa Rica Permaculture Community Website

## Overview

Arbor Eden is a marketing website for a sustainable permaculture community located in Costa Rica's Monteverde Cloud Forest. The site showcases available land parcels (quintas) designed by renowned permaculturist Dan Halsey, featuring comprehensive information about sustainable living, organic food production, and community features. The application serves as a lead generation platform for potential investors and residents interested in eco-friendly living and land investment opportunities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: Radix UI primitives with custom styling via class-variance-authority
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for lead management
- **Development Server**: Vite integration for hot module replacement in development
- **Error Handling**: Global error middleware with proper HTTP status codes

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle migrations with schema definition in shared directory
- **Development Storage**: In-memory storage implementation for development/testing
- **Database Provider**: Neon serverless PostgreSQL for production hosting

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Lead Storage**: Open API endpoints for contact form submissions
- **Admin Access**: Basic lead retrieval endpoint (unprotected)

### Form Management
- **Validation**: Zod schemas for runtime type checking and validation
- **Form State**: React Hook Form with Zod resolvers for form validation
- **User Feedback**: Toast notifications for form submission feedback

### SEO and Performance
- **Meta Tags**: Comprehensive Open Graph and Twitter Card metadata
- **Fonts**: Google Fonts integration with Playfair Display and Inter
- **Images**: External CDN usage (Unsplash) for high-quality visuals
- **Performance**: Vite's built-in optimization and code splitting

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migrations and schema management

### UI and Styling
- **shadcn/ui**: Pre-built accessible React components
- **Radix UI**: Unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Fast build tool with HMR support
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment optimizations

### External Content
- **Google Fonts**: Typography (Inter, Playfair Display)
- **Unsplash**: Stock photography for website imagery
- **YouTube**: Embedded videos showcasing the community
- **Existing Site Assets**: Community map and specific property images

### Form and Data Management
- **TanStack React Query**: Server state synchronization
- **React Hook Form**: Efficient form state management
- **Zod**: Runtime type validation and schema definition

### Hosting and Deployment
- **Replit**: Development and hosting platform
- **Static Asset Serving**: Express.js serving built frontend assets
- **Environment Variables**: Database connection and configuration management