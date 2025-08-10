# Documentation Generator Pro - Replit.md

## Overview

Documentation Generator Pro is a professional visual effects documentation tool that automatically generates comprehensive documentation for code projects. The application uses AI-powered content analysis to create marketplace-optimized documentation packages including README files, API documentation, marketing copy, and export capabilities for multiple formats.

The system is built as a full-stack web application with a React frontend and Express backend, designed specifically for visual effects developers who need to create professional documentation for marketplace distribution (CodeCanyon, MotionElements, VideoHive, etc.).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with dark theme as default
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for client-side routing
- **File Upload**: React Dropzone for drag-and-drop file handling
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Development**: TSX for TypeScript execution
- **File Processing**: Multer for multipart form handling
- **Storage**: In-memory storage implementation with interface for future database integration

### Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Comprehensive database schema supporting projects, analysis results, generation tasks, and output packages
- **Current Implementation**: Memory-based storage for development
- **Production Ready**: PostgreSQL schema defined with Neon Database serverless connector

### Authentication and Authorization
- **Current State**: No authentication implemented
- **Session Handling**: Express session infrastructure prepared
- **Future Implementation**: Ready for user-based access control

### Build and Development
- **Frontend Build**: Vite with React plugin and runtime error overlay
- **Backend Build**: esbuild for Node.js bundling
- **Development Mode**: Hot module replacement with Vite dev server
- **TypeScript**: Strict mode with comprehensive path aliases
- **Code Quality**: ESLint ready configuration

### Content Generation Pipeline
- **Analysis Engine**: JavaScript code complexity analysis
- **Content Generation**: Template-based documentation creation
- **SEO Optimization**: Keyword extraction and marketplace optimization
- **Export Formats**: ZIP, PDF, HTML, and Markdown export capabilities

### UI/UX Design Patterns
- **Layout**: Three-panel layout (upload, analysis, output)
- **Components**: Modular component architecture with consistent theming
- **Progress Tracking**: Real-time progress indicators for generation tasks
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Accessibility**: Radix UI primitives ensure WCAG compliance

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Neon Database serverless PostgreSQL driver
- **drizzle-orm**: Type-safe ORM for database operations
- **express**: Web application framework for Node.js
- **react**: UI library for component-based frontend
- **@tanstack/react-query**: Server state management and caching

### UI and Design Dependencies
- **@radix-ui/***: Comprehensive set of accessible UI primitives (20+ components)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library for consistent iconography

### Development and Build Tools
- **vite**: Frontend build tool and development server
- **tsx**: TypeScript execution engine
- **esbuild**: JavaScript bundler for backend
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit-specific development tools

### File Processing and Utilities
- **multer**: Multipart form data handling
- **react-dropzone**: File upload with drag-and-drop
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional className utility
- **nanoid**: Unique ID generation

### Form and Data Management
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation library
- **drizzle-zod**: Integration between Drizzle and Zod

### Session and State Management
- **connect-pg-simple**: PostgreSQL session store for Express
- **embla-carousel-react**: Carousel component for UI