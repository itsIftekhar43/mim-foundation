# MIM Foundation - React + Firebase

A modern foundation website built with React and Firebase, featuring event management, partner listings, and activity tracking.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with foundation website styling
- **Event Management**: Categorized upcoming and previous events with Firebase integration
- **Partner Directory**: Showcase organization partners with logos and descriptions
- **Activity Tracking**: Display foundation activities with program counts and statistics
- **Interactive Components**: Carousel, animated counters, and hover effects
- **Firebase Backend**: Real-time data management with Firestore
- **Authentication Ready**: Firebase Auth integration for admin features

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, React Router
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **Styling**: Custom CSS with Bootstrap Icons
- **Build Tool**: Vite

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase project with Firestore enabled

## 🔥 Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Follow the setup steps
4. Enable Firestore in Database section
5. Enable Authentication in Authentication section

### 2. Get Firebase Configuration

1. In Firebase Console, go to Project Settings
2. Under "Your apps", click the web app icon
3. Copy the Firebase configuration object

### 3. Configure Firebase in Project

1. Open `src/services/firebase.js`
2. Replace the placeholder config with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

### 4. Firestore Security Rules

In Firebase Console, go to Firestore Database → Rules and add:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Events collection
    match /events/{eventId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Partners collection
    match /partners/{partnerId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Activities collection
    match /activities/{activityId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Seed Initial Data (Optional)

To populate your Firebase with sample data, you can use the seed service:

```javascript
// In your browser console or temporarily in a component
import { seedAllData } from './src/services/seedService';
seedAllData();
```

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # Header, Footer, Navbar
│   ├── Carousel.jsx    # Image carousel component
│   ├── EventCard.jsx   # Event display card
│   ├── PartnerCard.jsx # Partner display card
│   ├── ActivityCard.jsx # Activity display card
│   └── StatsCounter.jsx # Animated statistics
├── pages/              # Page components
│   ├── Home.jsx        # Homepage with carousel and stats
│   ├── UpcomingEvents.jsx
│   ├── PreviousEvents.jsx
│   ├── Partners.jsx
│   ├── Activities.jsx
│   └── admin/
│       └── Login.jsx   # Admin authentication
├── services/           # Firebase services
│   ├── firebase.js     # Firebase configuration
│   ├── eventService.js # Event CRUD operations
│   ├── partnerService.js # Partner CRUD operations
│   ├── activityService.js # Activity CRUD operations
│   ├── authService.js  # Authentication functions
│   └── seedService.js  # Data seeding utilities
├── styles/            # Global styles
│   └── global.css     # Foundation website styling
└── routes/            # React Router configuration
    └── AppRoutes.jsx
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📊 Firebase Collections

### Events
```javascript
{
  title: string,
  date: string (YYYY-MM-DD),
  location: string,
  description: string,
  image: string (URL),
  type: string (medical, education, food, etc.)
}
```

### Partners
```javascript
{
  name: string,
  description: string,
  logo: string (URL),
  type: string (healthcare, education, food, etc.)
}
```

### Activities
```javascript
{
  title: string,
  description: string,
  icon: string (Bootstrap Icons class),
  count: number,
  date: string (YYYY-MM-DD),
  category: string
}
```

## 🎨 Design System

The project follows the foundation website design with:

- **Colors**:
  - Primary: #2c3e50
  - Secondary: #3498db
  - Light: #ecf0f1
  - Text Dark: #2c3e50
  - Text Light: #7f8c8d

- **Typography**: Segoe UI font family
- **Components**: Card-based layouts with hover effects
- **Responsive**: Mobile-first with breakpoint system

## 🔐 Authentication Features

The project includes Firebase Authentication setup for:

- Admin login functionality
- Protected routes for content management
- User session management

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables for Firebase config
4. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports static sites:

- Netlify
- Firebase Hosting
- AWS S3 + CloudFront

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Firebase Connection Issues
- Verify your Firebase configuration is correct
- Check that Firestore is enabled in your Firebase project
- Ensure Firestore security rules allow read access

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for any missing environment variables
- Verify all Firebase imports are correct

### Styling Issues
- Ensure Bootstrap Icons CDN is loaded in index.html
- Check global.css is imported in main.jsx
- Verify Tailwind CSS is not conflicting with custom styles
