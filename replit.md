# ShopHub E-Commerce Platform

## Overview

ShopHub is a full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js). The platform provides a complete online shopping experience with product browsing, shopping cart functionality, checkout process, order management, and an administrative dashboard for managing products and orders. The application features secure JWT-based authentication, image uploads via Cloudinary, and a modern, responsive UI built with React and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18 with TypeScript as the core framework
- Wouter for lightweight client-side routing
- Component-based architecture with reusable UI components

**State Management**
- Context API for global state management (authentication and shopping cart)
- TanStack Query for server state and data fetching
- Local storage persistence for cart items and authentication tokens

**Form Handling**
- React Hook Form for form state management
- Zod schemas for runtime validation
- @hookform/resolvers for integrating Zod with React Hook Form

**UI Framework**
- Tailwind CSS for utility-first styling
- shadcn/ui component library built on Radix UI primitives
- Custom design system with typography (Inter/Poppins), spacing units, and color tokens
- Responsive grid layouts for product catalogs, dashboards, and forms

**Design System**
- Product-first visual hierarchy inspired by modern e-commerce platforms
- Consistent spacing using Tailwind units (4, 6, 8, 12, 16, 20, 24)
- Typography scale: Poppins for headings, Inter for UI/body text
- Responsive breakpoints with mobile-first approach

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and routing
- Node.js runtime environment
- RESTful API design pattern

**Database & ORM**
- MongoDB as primary database
- Mongoose for ODM (Object Document Mapping) and schema validation
- Three main data models: User, Product, and Order
- Database connection management with automatic reconnection handling

**Authentication & Authorization**
- JWT (JSON Web Tokens) for stateless authentication
- Bcrypt for password hashing (10 salt rounds)
- Token-based authentication middleware
- Role-based access control (admin vs regular users)
- Token expiry handling with 7-day default expiration

**File Upload System**
- Multer middleware for handling multipart form data
- Cloudinary integration for image storage and transformation
- Image optimization: 1000x1000px limit, auto quality
- Support for multiple image uploads per product
- 5MB file size limit per upload

**API Structure**
- `/api/auth/*` - Authentication endpoints (register, login)
- `/api/products/*` - Product CRUD operations with search, filter, sort, pagination
- `/api/orders/*` - Order management and user order history
- `/api/admin/*` - Admin-only endpoints for product and order management

**Input Validation**
- Express Validator for request validation
- Zod schemas shared between frontend and backend
- Centralized error handling for validation failures

### Data Models

**User Model**
- Fields: name, email (unique), password (hashed), isAdmin (boolean), timestamps
- Unique email constraint for authentication
- Admin flag for role-based access

**Product Model**
- Fields: title, description, price, category, stock, images (array), timestamps
- Support for multiple product images
- Stock tracking for inventory management
- Category-based organization

**Order Model**
- Fields: orderId (unique), user (reference), items (array of order items), totalAmount, shipping info, orderStatus, paymentStatus, timestamps
- Embedded order items with product details snapshot
- Order status workflow: Pending → Processing → Shipped → Delivered
- Shipping information collection: name, phone, address, city, pincode

### Security Measures

**Authentication Security**
- JWT secret stored in environment variables
- Password hashing with bcrypt before storage
- Token expiry enforcement on both client and server
- Automatic logout on token expiration

**Input Validation**
- Server-side validation for all API endpoints
- Type safety with TypeScript throughout the application
- File type validation for image uploads

**CORS Configuration**
- Configured for cross-origin requests
- Credential support enabled

### Development Tools & Build Process

**Development**
- Vite for fast development server and HMR (Hot Module Replacement)
- TypeScript for type safety across client and server
- TSX for running TypeScript server code in development

**Build Process**
- Vite builds the React frontend to `dist/public`
- ESBuild bundles the Express server to `dist/index.js`
- Environment-based configuration (development vs production)
- Static file serving in production mode

**Code Organization**
- Monorepo structure with shared types/schemas
- Path aliases: `@/` for client, `@shared/` for shared code
- MVC-style separation: models, routes, middleware
- Component library structure for UI elements

## External Dependencies

**Database**
- MongoDB (connection via MONGODB_URI environment variable)
- Supports both local MongoDB and MongoDB Atlas

**Image Storage**
- Cloudinary for cloud-based image storage and CDN delivery
- Requires: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET

**Third-Party Services**
- Google Fonts API for typography (Inter, Poppins)
- No payment gateway integration (simulated checkout)

**Environment Variables Required**
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token signing
- `JWT_EXPIRES_IN` - Token expiration time (default: 7d)
- `CLOUDINARY_CLOUD_NAME` - Cloudinary account name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
- `NODE_ENV` - Environment mode (development/production)

**Key NPM Dependencies**
- Frontend: react, wouter, @tanstack/react-query, tailwindcss, zod, react-hook-form
- Backend: express, mongoose, jsonwebtoken, bcryptjs, multer, cloudinary
- UI Components: @radix-ui/* packages for accessible primitives
- Development: vite, typescript, tsx, esbuild

**Notable Design Decisions**
- Wouter chosen over React Router for lightweight routing
- Context API preferred over Redux for simpler state management needs
- Cloudinary selected for reliable image hosting with automatic optimization
- MongoDB/Mongoose for flexible document-based data modeling
- shadcn/ui for copy-paste component architecture with full customization