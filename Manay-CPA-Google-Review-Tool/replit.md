# Customer Feedback System

## Overview

This is a star rating feedback collection system built to gather customer experience data. The application presents users with a multi-stage feedback flow: starting with a star rating (1-5), then conditionally routing users based on their rating. Users who give 5 stars are redirected to a Google review page, while those giving lower ratings are asked to provide additional feedback comments. The system stores all feedback submissions in a database for later analysis.

The application is designed as a utility-focused feedback tool prioritizing clarity, accessibility, and user trust through Material Design principles.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks for local state, TanStack Query (React Query) for server state
- **UI Framework**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens

**Design System**:
- Material Design principles with custom "New York" style variant
- Light/dark mode support via CSS variables
- Responsive design with mobile breakpoint at 768px
- Custom color palette featuring trustworthy blue primary color (217 91% 60%)
- Typography using Inter font family with system font fallbacks

**Component Structure**:
- `FeedbackStage`: Main orchestration component managing the three-stage flow (rating → comment → thanks)
- `StarRating`: Interactive 5-star rating component with hover effects
- `LoadingSpinner`: Loading state indicator
- Extensive shadcn/ui component library for consistent UI patterns

**Key Architectural Decisions**:
- Component-based architecture for reusability and maintainability
- Separation of UI components from business logic
- TypeScript for type safety across the application
- Path aliases (@/, @shared/, @assets/) for clean imports

### Backend Architecture

**Framework**: Express.js with TypeScript
- **Build Tool**: Vite for development, esbuild for production builds
- **Module System**: ESM (ES Modules)
- **Development**: Hot module replacement via Vite middleware

**API Structure**:
- RESTful endpoints under `/api` prefix
- `POST /api/feedback`: Submit new feedback
- `GET /api/feedback`: Retrieve all feedback submissions

**Data Layer**:
- Drizzle ORM for type-safe database operations
- Schema-first approach with Zod validation
- In-memory storage implementation (`MemStorage`) for development/testing
- Designed to support PostgreSQL in production via Drizzle

**Key Architectural Decisions**:
- Storage abstraction layer (`IStorage` interface) allows swapping between in-memory and database implementations
- Shared schema definitions between client and server via `@shared` directory
- Request validation using Zod schemas derived from Drizzle table definitions
- Logging middleware for API request/response tracking

### Database Schema

**Tables**:
1. `users` - User authentication (currently unused in main flow)
   - id (UUID primary key)
   - username (unique text)
   - password (text)

2. `feedbacks` - Feedback submissions
   - id (UUID primary key)
   - contactId (text, optional) - HubSpot Contact ID passed via URL parameter
   - rating (integer, required) - 1-5 star rating
   - comments (text, optional) - Additional feedback text
   - platform (text, optional) - Source platform identifier
   - createdAt (timestamp, auto-generated)

**Design Decisions**:
- UUID primary keys for better distribution and security
- Nullable fields for optional data (comments, platform)
- Timestamp tracking for temporal analysis
- User table exists but authentication not implemented in current flow

### External Dependencies

**UI Libraries**:
- Radix UI: Unstyled, accessible component primitives
- Lucide React: Icon library
- class-variance-authority: Variant-based styling utility
- Tailwind CSS: Utility-first CSS framework

**Data Management**:
- TanStack Query: Server state management and caching
- React Hook Form: Form state management
- Zod: Runtime schema validation
- Drizzle ORM: TypeScript ORM for database operations

**Database**:
- Neon Database: Serverless PostgreSQL (via @neondatabase/serverless)
- Configured for PostgreSQL dialect in Drizzle

**Development Tools**:
- Vite: Build tool and dev server
- TypeScript: Type safety
- Replit plugins: Runtime error modal, cartographer, dev banner (dev only)

**Third-Party Integrations**:
- Google Reviews: Redirects 5-star ratings to `https://g.page/r/Ce_BT0bHJU_YEBM/review`
- HubSpot: Automatically creates support tickets for negative feedback (1-4 star ratings)
  - Authentication: Private Access Token via `HUBSPOT_ACCESS_TOKEN` environment variable
  - Uses HubSpot Tickets API (POST /crm/v3/objects/tickets) to create support tickets in the CRM
  - Contact Association: URL parameter `?contactId={{contact.hs_object_id}}` associates tickets with specific contacts using associationTypeId 16
  - Ticket Properties: 
    - Pipeline: "0"
    - Stage: "1" 
    - Category: "GENERAL_INQUIRY"
    - Source Type: "FORM"
    - Subject: "Customer Feedback - X/5 Stars"
  - Ticket Content: Rating, timestamp (Turkish locale), and user comments
  - Async/non-blocking: API responses return quickly without blocking user experience
  - Error handling: HubSpot failures are logged but don't block user experience
  - Implementation: `server/hubspot.ts` with `void createHubSpotFeedback(...).catch()` pattern
  - Successful ticket creation returns HTTP 201 with ticket ID (e.g., 32970077088)

**Key Design Decisions**:
- Serverless PostgreSQL chosen for scalability and managed infrastructure
- Schema validation at runtime (Zod) and compile-time (TypeScript) for data integrity
- Minimal external dependencies to reduce bundle size and complexity
- Component library approach (shadcn/ui) allows customization while maintaining consistency