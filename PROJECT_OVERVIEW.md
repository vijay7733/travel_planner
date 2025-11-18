# Travel Planner - Project Overview

## 📋 Project Description

A comprehensive, full-stack travel booking platform that enables users to discover destinations, book hotels, make payments, and provide feedback. The application features a modern React frontend with a robust Node.js backend, integrated with multiple third-party services for a complete travel booking experience.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Database      │
│   (React TS)    │◄──►│  (Node.js)      │◄──►│   (MongoDB)     │
│   Port: 3000    │    │   Port: 5000    │    │  Port: 27017    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Third-party    │    │   Services      │    │   External      │
│  Integrations   │    │   & Utils       │    │   APIs          │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern component-based UI library
- **TypeScript** - Type safety and enhanced development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **React Leaflet** - Interactive maps integration
- **html5-qrcode** - QR code scanning functionality

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Third-party Services
- **Google Places API** - Real-time location data and photos
- **Razorpay** - Payment gateway integration
- **Twilio** - SMS notification service
- **Nodemailer** - Email service
- **PDFKit** - PDF generation for booking confirmations

## 📁 Project Structure

```
travel planner/
├── frontend/                   # React TypeScript application
│   ├── src/
│   │   ├── pages/             # Main application pages (18 files)
│   │   ├── admin/             # Admin dashboard components
│   │   ├── components/        # Reusable UI components
│   │   ├── types/             # TypeScript type definitions
│   │   └── App.tsx            # Main application component
│   ├── package.json           # Frontend dependencies
│   └── vite.config.ts         # Vite configuration
├── backend/                   # Node.js Express server
│   ├── controllers/           # Request handlers (8 files)
│   ├── models/               # Database schemas (8 files)
│   ├── routes/               # API route definitions (9 files)
│   ├── services/             # Business logic services (5 files)
│   ├── middleware/           # Custom middleware
│   ├── utils/                # Utility functions
│   ├── app.js                # Express application setup
│   └── server.js             # Server entry point
├── *.md                      # Documentation files
└── package.json              # Project metadata
```

## 🎯 Key Features

### User Features
1. **Authentication System**
   - User registration with email verification
   - OTP-based login system
   - Password reset functionality
   - JWT-based session management

2. **Destination Discovery**
   - Browse curated travel destinations
   - Real-time data from Google Places API
   - High-quality photos and detailed information
   - Search and filter capabilities

3. **Hotel Booking System**
   - Complete booking workflow
   - Room type and capacity selection
   - Date range picker for check-in/check-out
   - Real-time pricing calculations

4. **Payment Integration**
   - Secure payment processing via Razorpay
   - Multiple payment methods support
   - Payment confirmation and receipts
   - Refund handling capabilities

5. **Booking Management**
   - View booking history
   - Track booking status
   - Download booking confirmations
   - Cancel or modify bookings

6. **Feedback System**
   - Comprehensive review system
   - Multiple rating categories (service, cleanliness, value, location, amenities)
   - Detailed feedback submission
   - Recommendation system

### Admin Features
1. **Admin Dashboard**
   - Comprehensive management interface
   - Analytics and reporting
   - System overview and metrics

2. **User Management**
   - View and manage user accounts
   - User activity monitoring
   - Account status management

3. **Booking Management**
   - Approve, reject, or modify bookings
   - Bulk booking operations
   - Payment tracking and reconciliation

4. **Feedback Management**
   - Review and moderate user feedback
   - Respond to customer reviews
   - Analytics on customer satisfaction

5. **System Settings**
   - Configure application settings
   - Manage system parameters
   - Update business rules

## 🗄️ Database Schema

### Core Models

#### User Model
```javascript
{
  name: String,
  lastName: String,
  email: String (unique),
  phone: String (unique),
  address: String,
  password: String (hashed),
  role: String (user/admin),
  emailVerified: Boolean,
  otpCode: String,
  otpExpiresAt: Date
}
```

#### Booking Model
```javascript
{
  userId: ObjectId (ref: User),
  userName: String,
  userEmail: String,
  hotelId: String,
  hotelName: String,
  roomType: String,
  rooms: Number,
  members: Number,
  checkIn: Date,
  checkOut: Date,
  totalAmount: Number,
  status: String (pending/confirmed/approved/rejected/cancelled),
  paymentProvider: String,
  paymentId: String
}
```

#### Feedback Model
```javascript
{
  userId: ObjectId (ref: User),
  bookingId: ObjectId (ref: Booking),
  destination: String,
  overallRating: Number (1-5),
  serviceRating: Number (1-5),
  cleanlinessRating: Number (1-5),
  valueRating: Number (1-5),
  locationRating: Number (1-5),
  amenitiesRating: Number (1-5),
  detailedFeedback: String,
  wouldRecommend: Boolean,
  isApproved: Boolean,
  businessResponse: String
}
```

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /signup` - User registration
- `POST /login` - User login
- `POST /verify-otp` - OTP verification
- `POST /forgot-password` - Password reset request
- `POST /reset-password` - Password reset confirmation

### Booking Routes (`/api/bookings`)
- `GET /` - Get user bookings
- `POST /` - Create new booking
- `GET /:id` - Get booking details
- `PUT /:id` - Update booking
- `DELETE /:id` - Cancel booking

### Admin Routes (`/api/admin`)
- `GET /users` - Get all users
- `GET /bookings` - Get all bookings
- `PUT /bookings/:id/status` - Update booking status
- `GET /feedback` - Get all feedback
- `GET /analytics` - Get system analytics

### Places Routes (`/api/places`)
- `GET /search` - Search places
- `GET /:placeId/details` - Get place details
- `GET /:placeId/photos` - Get place photos

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- Google Places API key
- Razorpay account (for payments)

### Quick Start
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd travel-planner
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Configure environment variables
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Environment Configuration**
   - Configure MongoDB connection string
   - Add Google Places API key
   - Set up Razorpay credentials
   - Configure email and SMS services

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
# Database
MONGODB_URI=mongodb://localhost:27017/travel_planner

# Authentication
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

# Google Places API
GOOGLE_PLACES_API_KEY=your_google_places_api_key

# Payment Gateway
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Communication Services
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
EMAIL_SERVICE_API_KEY=your_email_api_key
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## 📊 Features Overview

| Feature Category | User Features | Admin Features |
|-----------------|---------------|----------------|
| **Authentication** | ✅ Signup/Login<br>✅ OTP Verification<br>✅ Password Reset | ✅ Admin Login<br>✅ Role Management |
| **Destinations** | ✅ Browse Destinations<br>✅ Search & Filter<br>✅ View Details | ✅ Manage Destinations<br>✅ Content Moderation |
| **Bookings** | ✅ Create Bookings<br>✅ View History<br>✅ Modify/Cancel | ✅ Manage All Bookings<br>✅ Approve/Reject<br>✅ Analytics |
| **Payments** | ✅ Secure Payments<br>✅ Payment History<br>✅ Refunds | ✅ Payment Tracking<br>✅ Reconciliation |
| **Feedback** | ✅ Submit Reviews<br>✅ Rating System | ✅ Moderate Reviews<br>✅ Business Responses |
| **Communication** | ✅ Email Notifications<br>✅ SMS Alerts | ✅ Bulk Communications |

## 🎨 User Interface

### Design System
- **Color Scheme**: Modern, travel-inspired palette
- **Typography**: Clean, readable fonts
- **Icons**: Lucide React icon library
- **Layout**: Responsive grid system with Tailwind CSS
- **Components**: Reusable, modular design components

### Key Pages
1. **Landing Page** - Marketing and user onboarding
2. **Destinations Page** - Browse and search destinations
3. **Booking Page** - Complete booking workflow
4. **Booking History** - Manage user bookings
5. **Admin Dashboard** - Administrative interface
6. **Feedback Page** - Review and rating system

## 🔒 Security Features

- **Authentication**: JWT-based secure authentication
- **Password Security**: bcrypt hashing with salt
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured cross-origin resource sharing
- **Environment Security**: Sensitive data in environment variables
- **Payment Security**: PCI-compliant payment processing via Razorpay

## 📈 Performance & Scalability

- **Frontend**: Optimized React components with lazy loading
- **Backend**: Efficient database queries with proper indexing
- **Caching**: Strategic caching for frequently accessed data
- **API Design**: RESTful architecture with proper status codes
- **Database**: Optimized MongoDB schemas with appropriate indexes

## 🧪 Testing & Quality

- **Code Quality**: TypeScript for type safety
- **Linting**: ESLint configuration for code consistency
- **Error Handling**: Comprehensive error handling throughout the application
- **Logging**: Structured logging for debugging and monitoring

## 📚 Documentation

- `QUICK_SETUP_GUIDE.md` - 5-minute setup instructions
- `BACKEND_STARTUP_GUIDE.md` - Detailed backend configuration
- `RAZORPAY_SETUP.md` - Payment gateway setup guide
- `DYNAMIC_WANDER_GUIDE_SETUP.md` - Advanced features setup

## 🚀 Deployment Considerations

### Production Checklist
- [ ] Environment variables configured
- [ ] Database connection secured
- [ ] API keys and secrets secured
- [ ] SSL certificates installed
- [ ] Error monitoring setup
- [ ] Backup strategies implemented
- [ ] Performance monitoring configured

### Recommended Hosting
- **Frontend**: Vercel, Netlify, or AWS S3 + CloudFront
- **Backend**: AWS EC2, Heroku, or DigitalOcean
- **Database**: MongoDB Atlas or self-hosted MongoDB
- **CDN**: CloudFront or CloudFlare for static assets

## 🔮 Future Enhancements

### Potential Features
- Multi-language support (i18n)
- Mobile application (React Native)
- Real-time chat support
- Advanced analytics dashboard
- Integration with more payment gateways
- Social media integration
- Loyalty program system
- AI-powered destination recommendations

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch
3. Make changes with proper testing
4. Submit pull request with detailed description
5. Code review and merge

### Code Standards
- Follow existing code style and conventions
- Write meaningful commit messages
- Include proper documentation for new features
- Ensure all tests pass before submission

---

**Travel Planner** is a production-ready, scalable travel booking platform that demonstrates modern web development practices and provides a comprehensive solution for travel booking businesses.

*Last Updated: October 2024*
