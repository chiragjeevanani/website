# ShopHub - Full-Stack MERN E-Commerce Platform

A complete e-commerce web application built with the MERN stack (MongoDB, Express, React, Node.js) featuring user authentication, product management, shopping cart, checkout, and an admin dashboard.

## 🌟 Features

### User Features
- **Browse Products** - Search, filter by category, sort by price, pagination
- **Product Details** - Image gallery, stock information, add to cart
- **Shopping Cart** - Manage quantities, remove items, view totals
- **Checkout** - Shipping information form, order summary, simulated payment
- **Order History** - View past orders with status tracking
- **User Authentication** - Secure registration and login with JWT

### Admin Features
- **Dashboard** - Overview with total products, orders, revenue, and pending orders
- **Product Management** - Create, edit, delete products with multi-image uploads
- **Order Management** - View all orders, update order status
- **Image Uploads** - Cloudinary integration for product images

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Tailwind CSS + shadcn/ui for styling
- React Hook Form + Zod for form validation
- Context API for global state (auth, cart)

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT authentication
- Bcrypt for password hashing
- Multer + Cloudinary for file uploads
- Express Validator for input validation

## 📋 Prerequisites

- **Node.js** 18+ 
- **MongoDB** (local installation or MongoDB Atlas account)
- **Cloudinary account** (for image uploads)

## 🚀 Quick Start (Windows)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd shophub
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory (or use Replit Secrets if on Replit):

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shophub?retryWrites=true&w=majority

# JWT Secret (use a secure random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Server Port (optional, defaults to 5000)
PORT=5000
```

#### Getting Your Environment Variables:

**MongoDB Atlas** (Free Tier):
1. Visit [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string and replace `<password>` with your database user password

**Cloudinary** (Free Tier):
1. Visit [cloudinary.com](https://cloudinary.com/)
2. Create a free account
3. Go to Dashboard
4. Copy your Cloud Name, API Key, and API Secret

### 4. Seed the Database

Run the seed script to populate sample products and create test users:

```bash
npm run seed
```

This will create:
- Admin user: `admin@example.com` / `password123`
- Regular user: `user@example.com` / `password123`
- 10 sample products across different categories

### 5. Start the Development Server

```bash
npm run dev
```

The application will run on:
- Frontend: http://localhost:5000
- Backend API: http://localhost:5000/api

## 📝 Test Credentials

### Admin Account
- **Email**: admin@example.com
- **Password**: password123
- **Access**: Full admin dashboard, product management, order management

### Regular User Account
- **Email**: user@example.com
- **Password**: password123
- **Access**: Browse, cart, checkout, order history

## 🗂️ Project Structure

```
shophub/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── lib/            # Context providers, utilities
│   │   └── App.tsx         # Main app component
│   └── index.html
├── server/                 # Backend Express application
│   ├── models/             # Mongoose models
│   ├── middleware/         # Auth, upload middleware
│   ├── routes.ts           # API routes
│   ├── db.ts               # Database connection
│   └── seed.ts             # Database seeding script
├── shared/                 # Shared TypeScript types
│   └── schema.ts           # Data models and validation schemas
└── package.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get products (pagination, search, filter, sort)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create order (authenticated)
- `GET /api/orders` - Get all orders (admin only)
- `GET /api/orders/user/:userId` - Get user orders (owner or admin)
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats (admin only)

### Upload
- `POST /api/upload` - Upload product images (admin only)

## 🔐 Security Features

- Passwords hashed with bcrypt
- JWT tokens with configurable expiry
- Protected routes with authentication middleware
- Admin-only routes with authorization
- Input validation on all endpoints
- CORS configured for client-server communication
- Automatic token expiry handling with auto-logout

## 🎨 Design System

The application follows modern e-commerce design patterns:
- Clean, minimalist interface
- Responsive design (mobile-first)
- Consistent spacing and typography
- Professional color scheme
- Smooth interactions and transitions
- Accessible UI components

## 📦 NPM Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Run production server
npm run seed         # Seed database with sample data
npm run check        # Type check with TypeScript
```

## 🌐 Deployment

The application is ready to deploy to platforms like:
- **Replit** - Deploy directly from your Repl
- **Vercel** - Frontend deployment
- **Heroku** - Full-stack deployment
- **DigitalOcean** - VPS deployment

Make sure to set all environment variables in your deployment platform's settings.

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure your IP address is whitelisted in MongoDB Atlas
- Check that your connection string is correct
- Verify database user credentials

### Cloudinary Upload Issues
- Verify all Cloudinary credentials are correct
- Check that images are under 5MB
- Ensure your Cloudinary account has upload permissions

### Port Already in Use
If port 5000 is already in use, set a different PORT in your `.env` file:
```env
PORT=3000
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using the MERN stack
