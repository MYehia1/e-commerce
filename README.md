# 🛒 E-Commerce Platform

A modern, full-featured e-commerce platform built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. This project features a comprehensive online shopping experience with user authentication, product management, shopping cart functionality, and order processing.

![Next.js](https://img.shields.io/badge/Next.js-15.5.3-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)

## ✨ Features

### 🔐 Authentication & User Management
- **NextAuth.js Integration** - Secure authentication system
- **User Registration & Login** - Complete user account management
- **Password Recovery** - Forgot password and reset functionality
- **Email Verification** - OTP-based email verification system
- **Profile Management** - User profile updates and settings

### 🛍️ E-Commerce Core Features
- **Product Catalog** - Browse products with categories and brands
- **Search & Filtering** - Advanced product search and filtering options
- **Product Details** - Detailed product pages with images and descriptions
- **Shopping Cart** - Add, remove, and update cart items
- **Wishlist** - Save products for later purchase
- **Checkout Process** - Streamlined checkout with multiple payment options
- **Order Management** - Order history and order tracking

### 🎨 User Experience
- **Responsive Design** - Mobile-first, fully responsive interface
- **Modern UI Components** - Built with Radix UI and Tailwind CSS
- **Interactive Sliders** - Product and category carousels using Swiper
- **Loading States** - Smooth loading animations and skeleton screens
- **Toast Notifications** - User feedback with Sonner toast library
- **Dark Mode Support** - Theme switching capability

### 🔧 Technical Features
- **Server Actions** - Next.js 15 server actions for data mutations
- **TypeScript** - Full type safety throughout the application
- **Context API** - Global state management for cart and user data
- **Custom Hooks** - Reusable React hooks for common functionality
- **Form Validation** - React Hook Form with Zod schema validation
- **API Integration** - RESTful API integration with proper error handling

## 🏗️ Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes
│   │   ├── login/
│   │   ├── register/
│   │   ├── forget-password/
│   │   ├── reset-password/
│   │   └── verify-code/
│   ├── brands/                   # Brand pages
│   ├── categories/               # Category pages
│   ├── products/                 # Product pages
│   ├── cart/                     # Shopping cart
│   ├── wishlist/                 # User wishlist
│   ├── checkout/                 # Checkout process
│   ├── myorders/                 # Order history
│   ├── api/                      # API routes
│   └── _components/              # Shared components
├── actions/                      # Server actions
├── api/                          # API service layer
├── components/                   # Reusable UI components
├── context/                      # React Context providers
├── lib/                          # Utility functions
├── schema/                       # Zod validation schemas
├── types/                        # TypeScript type definitions
└── utilities/                    # Helper functions
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MYehia1/e-commerce.git
   cd e-commerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   
   Create a `.env.local` file in the root directory:
   ```env
   # NextAuth Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret_key
   
   # API Configuration
   NEXT_PUBLIC_API_URL=https://ecommerce.routemisr.com/api/v1
   
   # Add other environment variables as needed
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   
   Navigate to [https://e-commerce-eight-eta-24.vercel.app/](https://e-commerce-eight-eta-24.vercel.app/) to see the application.

## 📦 Tech Stack

### Frontend
- **Framework**: Next.js 15.5.3 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI primitives
- **Icons**: FontAwesome 7, Lucide React
- **Animations**: Custom CSS animations
- **Carousel**: Swiper.js 12

### State Management
- **Global State**: React Context API
- **Form State**: React Hook Form 7.62
- **Server State**: Native fetch with Next.js caching

### Authentication
- **Library**: NextAuth.js 4.24
- **JWT**: JWT decode for token handling
- **Validation**: Zod schema validation

### Development Tools
- **Linting**: ESLint 9 with Next.js config
- **Type Checking**: TypeScript strict mode
- **Build Tool**: Turbopack (Next.js)
- **Package Manager**: npm/yarn

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server with Turbopack

# Production
npm run build        # Build for production
npm start           # Start production server

# Code Quality
npm run lint        # Run ESLint
npm run type-check  # Run TypeScript compiler
```

## 🌐 API Integration

The application integrates with the RouteEgypt E-commerce API:

- **Base URL**: `https://ecommerce.routemisr.com/api/v1`
- **Endpoints**: Products, Categories, Brands, Cart, Orders, Authentication
- **Authentication**: JWT token-based authentication

### Key API Features:
- Product catalog management
- User authentication and authorization
- Shopping cart operations
- Order processing and management
- Wishlist functionality

## 🎯 Key Components

### Authentication System
- Secure login/register flow
- Password reset with email verification
- JWT token management
- Protected routes and API calls

### Shopping Experience
- **Product Catalog**: Grid/list view with pagination
- **Product Details**: Image gallery, reviews, related products
- **Shopping Cart**: Real-time cart updates and persistence
- **Checkout**: Multi-step checkout with validation
- **Order Management**: Order history and status tracking

### Admin Features
- Product management (future enhancement)
- Order management dashboard (future enhancement)
- User management (future enhancement)

## 🚦 Development Guidelines

### Code Organization
- **Components**: Reusable UI components in `/components`
- **Pages**: Route components in `/app`
- **Logic**: Business logic in server actions and API services
- **Types**: Centralized TypeScript definitions
- **Styles**: Tailwind classes with custom CSS when needed

### Best Practices
- **Type Safety**: Comprehensive TypeScript usage
- **Component Patterns**: Compound components and custom hooks
- **Error Handling**: Graceful error boundaries and fallbacks
- **Performance**: Code splitting and lazy loading
- **Accessibility**: WCAG compliant components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing React framework
- **Vercel** - For hosting and deployment platform
- **Tailwind CSS** - For the utility-first CSS framework
- **Radix UI** - For accessible UI primitives
- **RouteEgypt** - For the e-commerce API

## 📞 Support

For support, email [mahmoud.yehia.ibrahim@gmail.com](mailto:mahmoud.yehia.ibrahim@gmail.com) or create an issue on GitHub.

---

**Made with ❤️ and ☕ by Mahmoud Yehia Ahmed**

---

## 🔄 Recent Updates

- ✅ Upgraded to Next.js 15 with App Router
- ✅ Implemented TypeScript strict mode
- ✅ Added comprehensive error handling
- ✅ Enhanced responsive design
- ✅ Optimized performance and loading states
- 🔄 Working on advanced filtering system
- 🔄 Planning admin dashboard implementation

---

*Last updated: October 2025*
