# 🚀 Digital Marketing Portfolio & Blog Platform

A modern, full-stack portfolio website and blog platform built with React, TypeScript, Firebase, and Tailwind CSS. Features a complete content management system, real-time commenting, and professional design with dark/light mode support.

## 🌟 Live Demo

**[View Live Site →](https://shrawankumaryadav.com.np)**

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Setup](#-environment-setup)
- [Development](#-development)
- [Deployment](#-deployment)
- [API Documentation](#-api-documentation)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎨 **Frontend Features**
- **Modern Design**: Clean, responsive design with Framer Motion animations
- **Dark/Light Theme**: Toggle between themes with system preference detection
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Performance Optimized**: Lazy loading, image optimization, and efficient rendering
- **SEO Friendly**: Meta tags, structured data, and search engine optimization

### 📝 **Blog System**
- **Rich Text Editor**: React Quill integration for content creation
- **Category Management**: Organize posts with categories and tags
- **Image Upload**: Cloudinary integration for media management
- **Draft/Publish System**: Save drafts and publish when ready
- **Search & Filter**: Search posts by title, content, and filter by categories
- **Pagination**: Efficient post loading with cursor-based pagination

### 💬 **Comment System**
- **Real-time Comments**: Firebase Functions for comment submission
- **Moderation System**: Admin approval workflow for comments
- **Spam Protection**: IP tracking and user agent logging
- **Email Notifications**: Automatic email alerts for new comments

### 🔐 **Admin Dashboard**
- **Secure Authentication**: Firebase Auth with protected routes
- **Content Management**: Full CRUD operations for posts and comments
- **Media Library**: Image upload and management with Cloudinary
- **Analytics Overview**: Post statistics and engagement metrics
- **Responsive Admin Panel**: Mobile-friendly administration interface

### 🛡️ **Security & Performance**
- **Firebase Security Rules**: Comprehensive Firestore security
- **Type Safety**: Full TypeScript implementation
- **Error Handling**: Graceful error management throughout the app
- **Form Validation**: React Hook Form with Yup validation
- **DOMPurify**: XSS protection for user-generated content

---

## 🛠️ Tech Stack

### **Frontend**
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Router DOM** - Client-side routing
- **React Hook Form** - Efficient form handling
- **React Quill** - Rich text editor for content creation
- **Lucide React** - Beautiful icon library

### **Backend & Services**
- **Firebase Auth** - User authentication and authorization
- **Firestore** - NoSQL document database
- **Firebase Functions** - Serverless backend functions
- **Firebase Hosting** - Static site hosting
- **Cloudinary** - Image and media management
- **Nodemailer** - Email notifications

### **Development Tools**
- **ESLint** - Code linting and style enforcement
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

---

## 📁 Project Structure

```
├── 📁 functions/                  # Firebase Functions (Backend)
│   ├── 📄 package.json           # Functions dependencies
│   ├── 📄 tsconfig.json          # TypeScript config
│   └── 📁 src/
│       └── 📄 index.ts            # Comment submission function
├── 📁 src/                        # React Application
│   ├── 📄 App.tsx                 # Main app component
│   ├── 📄 firebase.ts             # Firebase configuration
│   ├── 📄 main.tsx                # App entry point
│   ├── 📁 assets/                 # Static assets
│   │   └── 📁 img/                # Image files
│   ├── 📁 components/             # Reusable components
│   │   ├── 📄 Navbar.tsx          # Navigation component
│   │   ├── 📄 Footer.tsx          # Footer component
│   │   ├── 📄 NewPostModal.tsx    # Post creation modal
│   │   ├── 📄 EditPostModal.tsx   # Post editing modal
│   │   ├── 📄 MediaLibrary.tsx    # Media management
│   │   ├── 📄 RichTextEditor.tsx  # Content editor
│   │   └── 📄 ProtectedRoute.tsx  # Auth guard
│   ├── 📁 contexts/               # React contexts
│   │   ├── 📄 AuthContext.tsx     # Authentication state
│   │   └── 📄 ThemeContext.tsx    # Theme management
│   ├── 📁 pages/                  # Page components
│   │   ├── 📄 Home.tsx            # Landing page
│   │   ├── 📄 About.tsx           # About page
│   │   ├── 📄 Services.tsx        # Services page
│   │   ├── 📄 Blog.tsx            # Blog listing
│   │   ├── 📄 BlogPost.tsx        # Individual post
│   │   ├── 📄 Contact.tsx         # Contact page
│   │   ├── 📄 AdminLogin.tsx      # Admin authentication
│   │   └── 📄 AdminDashboard.tsx  # Admin panel
│   ├── 📁 services/               # API services
│   │   ├── 📄 posts.ts            # Post CRUD operations
│   │   ├── 📄 comments.ts         # Comment management
│   │   ├── 📄 media.ts            # Media operations
│   │   └── 📄 categories.ts       # Category management
│   └── 📁 utils/                  # Utility functions
│       ├── 📄 cdn.ts              # CDN helpers
│       └── 📄 cloudinary.ts       # Image upload
├── 📄 package.json                # Dependencies and scripts
├── 📄 vite.config.ts              # Vite configuration
├── 📄 tailwind.config.js          # Tailwind CSS config
├── 📄 firestore.rules            # Firestore security rules
└── 📄 README.md                   # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Firebase CLI** (`npm install -g firebase-tools`)
- **Firebase Project** with Firestore and Authentication enabled
- **Cloudinary Account** for image management

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-portfolio
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   npm install
   
   # Install Firebase Functions dependencies
   cd functions
   npm install
   cd ..
   ```

3. **Firebase Setup**
   ```bash
   # Login to Firebase
   firebase login
   
   # Initialize Firebase (if not already done)
   firebase init
   ```

---

## 🔧 Environment Setup

Create a `.env` file in the root directory:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_FIREBASE_FUNCTIONS_REGION=us-central1

# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

### Firebase Functions Environment Variables

```bash
# Set email notification settings
firebase functions:config:set notify.email="your-email@example.com"
firebase functions:config:set notify.host="smtp.gmail.com"
firebase functions:config:set notify.user="your-smtp-user"
firebase functions:config:set notify.pass="your-smtp-password"
```

---

## 💻 Development

### Start Development Server

```bash
# Start frontend development server
npm run dev

# Start Firebase Functions emulator (in another terminal)
cd functions
npm run serve
```

### Available Scripts

```bash
# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Firebase Functions
cd functions
npm run build        # Compile TypeScript
npm run serve        # Start Functions emulator
npm run deploy       # Deploy functions to Firebase
```

---

## 📱 Pages & Features

### **Public Pages**
- **Home** (`/`) - Hero section, services overview, testimonials
- **About** (`/about`) - Personal/company information
- **Services** (`/services`) - Service offerings and packages
- **Blog** (`/blog`) - Blog post listing with search and filters
- **Blog Post** (`/blog/:slug`) - Individual blog post with comments
- **Contact** (`/contact`) - Contact form and information

### **Admin Pages**
- **Admin Login** (`/admin/login`) - Secure authentication
- **Admin Dashboard** (`/admin/dashboard`) - Content management system

### **Key Components**

#### **Blog System**
- Rich text editor with formatting options
- Image upload and embedding
- Category and tag management
- SEO-friendly slug generation
- Draft/publish workflow

#### **Comment System**
- Real-time comment submission
- Admin moderation workflow
- Spam protection and filtering
- Email notifications for new comments

#### **Media Library**
- Drag-and-drop image upload
- Cloudinary integration
- Image optimization and resizing
- Organized media management

---

## 🚀 Deployment

### Firebase Hosting

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Firebase**
   ```bash
   # Deploy everything
   firebase deploy
   
   # Deploy only hosting
   firebase deploy --only hosting
   
   # Deploy only functions
   firebase deploy --only functions
   ```

### Environment Variables in Production

Ensure all environment variables are properly set in your hosting provider or build system.

---

## 🔗 API Documentation

### Firebase Functions

#### **submitComment**
Handles comment submission with spam protection and email notifications.

**Endpoint**: `https://your-region-your-project.cloudfunctions.net/submitComment`

**Method**: POST (Firebase Callable Function)

**Parameters**:
```typescript
{
  postId: string;    // Blog post ID
  author: string;    // Commenter name
  content: string;   // Comment content
}
```

**Response**:
```typescript
{
  id: string;        // Generated comment ID
}
```

### Firestore Collections

#### **Posts** (`/posts`)
```typescript
{
  title: string;
  slug: string;
  content: string;
  imageUrl?: string;
  tags?: string[];
  categoryId?: string;
  status: 'Draft' | 'Published';
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

#### **Comments** (`/comments`)
```typescript
{
  postId: string;
  author: string;
  content: string;
  status: 'pending' | 'approved' | 'spam';
  createdAt: Timestamp;
  updatedAt: Timestamp;
  meta: {
    ip: string;
    userAgent: string;
  };
}
```

#### **Categories** (`/categories`)
```typescript
{
  name: string;
  slug: string;
  description?: string;
  postCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

#### **Media** (`/media`)
```typescript
{
  url: string;
  publicId: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  folder?: string;
  resourceType?: string;
  uploadedAt: Timestamp;
}
```

---

## 🔒 Security Features

### **Firebase Security Rules**
- Admin-only write access for posts and categories
- Comment moderation system
- User authentication validation
- Data type and field validation

### **Frontend Security**
- XSS protection with DOMPurify
- Type-safe API calls
- Protected admin routes
- Input validation and sanitization

### **Backend Security**
- Request metadata logging (IP, User Agent)
- Rate limiting through Firebase
- Secure environment variable handling
- Email notification for security events

---

## 🎨 Customization

### **Theme Customization**
The theme can be customized in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      brand: {
        primary: '#your-primary-color',
        secondary: '#your-secondary-color',
      }
    }
  }
}
```

### **Content Customization**
- Update personal information in page components
- Modify service offerings in `Services.tsx`
- Customize hero section in `Home.tsx`
- Update contact information in `Contact.tsx`

---

## 📈 Performance Optimizations

### 🚀 **Current Performance Issues & Solutions**

Based on the latest performance audit, here are the identified issues and their solutions:

#### **1. Cache Lifetime Optimization** 
**Issue**: Missing cache headers (Est. savings: 398 KiB)
```javascript
// vite.config.ts - Add cache headers
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
          ui: ['framer-motion', 'lucide-react']
        }
      }
    }
  }
});
```

#### **2. Bundle Size Optimization**
**Issue**: Large JavaScript bundles (320.1 KiB with 184.6 KiB unused)

**Solutions**:
```bash
# Analyze bundle size
npm run build -- --analyze

# Tree-shaking optimization
npm install -D vite-bundle-analyzer
```

```javascript
// Dynamic imports for heavy components
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const RichTextEditor = lazy(() => import('./components/RichTextEditor'));

// Conditional loading
if (isAdmin) {
  import('./components/AdminComponents');
}
```

#### **3. Critical Request Chain Optimization**
**Issue**: Maximum critical path latency: 5,822 ms

**Solutions**:
```html
<!-- index.html - Add preconnect hints -->
<link rel="preconnect" href="https://firebase.googleapis.com">
<link rel="preconnect" href="https://firebaseapp.com">
<link rel="preconnect" href="https://www.googleapis.com">
<link rel="dns-prefetch" href="https://res.cloudinary.com">
```

```javascript
// Defer non-critical Firebase features
const analytics = lazy(() => import('firebase/analytics'));
const functions = lazy(() => import('firebase/functions'));
```

#### **4. Server Response Time**
**Issue**: Slow server response (1,413 ms)

**Firebase Hosting Optimization**:
```json
// firebase.json
{
  "hosting": {
    "headers": [
      {
        "source": "/assets/**",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      },
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control", 
            "value": "public, max-age=604800"
          }
        ]
      }
    ]
  }
}
```

#### **5. Image Optimization**
```javascript
// utils/imageOptimization.ts
export const getOptimizedImageUrl = (url: string, width?: number) => {
  if (url.includes('cloudinary.com')) {
    const baseUrl = url.split('/upload/')[0];
    const imagePath = url.split('/upload/')[1];
    const transforms = [
      'f_auto', // Auto format
      'q_auto', // Auto quality
      width ? `w_${width}` : 'w_auto',
      'c_scale'
    ].join(',');
    return `${baseUrl}/upload/${transforms}/${imagePath}`;
  }
  return url;
};
```

#### **6. Component-Level Optimizations**

```tsx
// Use React.memo for heavy components
const AdminDashboard = React.memo(() => {
  // Component logic
});

// Optimize re-renders with useMemo and useCallback
const BlogPost = () => {
  const memoizedContent = useMemo(() => 
    DOMPurify.sanitize(content), [content]
  );
  
  const handleComment = useCallback((comment) => {
    // Handle comment logic
  }, []);
};

// Virtualization for long lists
import { FixedSizeList as List } from 'react-window';

const BlogList = ({ posts }) => (
  <List
    height={600}
    itemCount={posts.length}
    itemSize={200}
  >
    {({ index, style }) => (
      <div style={style}>
        <BlogCard post={posts[index]} />
      </div>
    )}
  </List>
);
```

#### **7. Advanced Performance Techniques**

```javascript
// Service Worker for caching
// public/sw.js
const CACHE_NAME = 'portfolio-v1';
const urlsToCache = [
  '/',
  '/assets/index.css',
  '/assets/index.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});
```

```tsx
// Intersection Observer for lazy loading
const LazyImage = ({ src, alt }) => {
  const [inView, setInView] = useState(false);
  const imgRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    
    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef}>
      {inView && <img src={src} alt={alt} loading="lazy" />}
    </div>
  );
};
```

### 🎯 **Performance Monitoring**

```bash
# Performance testing tools
npm install -D lighthouse-ci web-vitals

# Bundle analysis
npm install -D webpack-bundle-analyzer
```

```javascript
// web-vitals monitoring
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

### 📊 **Expected Performance Improvements**

After implementing these optimizations:
- **Bundle Size**: Reduce from 320KB to ~180KB (-44%)
- **Cache Savings**: 398 KiB through proper caching
- **Load Time**: Reduce critical path from 5.8s to ~2.5s
- **Unused JS**: Remove 184.6 KiB of unused code
- **Server Response**: Target <500ms response time

### 🔧 **Performance Checklist**

- [ ] Implement code splitting for large components
- [ ] Add preconnect hints for external domains
- [ ] Configure proper cache headers
- [ ] Optimize images with Cloudinary transformations
- [ ] Defer non-critical JavaScript
- [ ] Implement service worker for caching
- [ ] Use React.memo for expensive components
- [ ] Add virtual scrolling for long lists
- [ ] Monitor Core Web Vitals
- [ ] Set up performance CI/CD pipeline

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Firebase** for backend services
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations
- **Cloudinary** for media management
- **Lucide** for beautiful icons

---

## 📞 Contact

**Shrawan Kumar Yadav** (Digital Marketing Expert)
- 🌐 **Website**: [shrawankumaryadav.com.np](https://shrawankumaryadav.com.np)
- 📧 **Email**: contact@shrawankumaryadav.com.np

### 🔗 **Connect on Social Media**

- 💻 **GitHub**: [@shrawanyadav](https://github.com/shrawanyadav)
- 💼 **LinkedIn**: [@shrawankumaryadav](https://linkedin.com/in/shrawankumaryadav)
- 🐦 **Twitter/X**: [@shrawanyadav](https://twitter.com/shrawanyadav)
- 📸 **Instagram**: [@shrawankumaryadav](https://instagram.com/shrawankumaryadav)
- 📘 **Facebook**: [@shrawankumaryadav](https://facebook.com/shrawankumaryadav)
- 🎥 **YouTube**: [@shrawankumaryadav](https://youtube.com/@shrawankumaryadav)
- 💬 **Discord**: shrawankumaryadav
- 📱 **TikTok**: [@shrawankumaryadav](https://tiktok.com/@shrawankumaryadav)
- � **Portfolio**: [linktr.ee/shrawankumaryadav](https://linktr.ee/shrawankumaryadav)

---

### 👨‍💻 **Developer Information**

**Anand KanishkZ** (Website Developer)
- 💻 **GitHub**: [@anandkanishkZ](https://github.com/anandkanishkZ)
- � **LinkedIn**: [@anandkanishkZ](https://linkedin.com/in/anandkanishkZ)
- � **Twitter/X**: [@anandkanishkZ](https://twitter.com/anandkanishkZ)
- 📸 **Instagram**: [@anandkanishkZ](https://instagram.com/anandkanishkZ)
- 📧 **Email**: info@zwickytechnology.com

**Find developer everywhere**: `@anandkanishkZ`

---

## 🐛 Issues & Support

If you encounter any issues or need support:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed description
3. Include steps to reproduce the problem
4. Attach relevant screenshots or error messages

---

**Made with ❤️ by Anand KanishkZ for Shrawan Kumar Yadav**