# AI Resume Analyzer - Modern SaaS Application

A professional, modern AI-powered resume analyzer web application built with React, TypeScript, and Tailwind CSS.

## Features

### 🔐 Authentication
- Login and Signup pages with form validation
- Demo account support for quick testing
- Persistent user sessions with localStorage
- Clean, modern UI with gradient design

### 📊 User Dashboard
- Welcome message with personalized greeting
- Statistics cards (Resumes analyzed, Average score, Best score)
- Quick action buttons for analysis
- Recent analyses preview
- Pro tips and best practices

### 📄 Resume Upload
- Drag & drop file upload interface
- Support for PDF and DOCX formats
- Visual file preview and removal option
- Professional upload area design

### 🎯 Job Description Input
- Large text area for pasting job descriptions
- Real-time analysis trigger
- Role-based analysis adaptation

### 👤 Role Selection
- Dropdown menu with 3 roles:
  - Software Developer
  - Data Analyst
  - Designer
- Analysis customized per role

### 📈 Results Dashboard
- Resume Score with animated progress bar
- Job Description match percentage
- Extracted skills highlighted in green
- Missing skills highlighted in orange
- AI-powered feedback and recommendations
- Beautiful card-based layout

### 📚 Resume History
- List of all previous analyses
- View, download, and delete options
- Score and role information
- Date tracking

### 💾 Download Report
- Export analysis results
- Share functionality
- Copy results to clipboard

### 🎨 Design & UX
- Modern AI SaaS style with gradient accents
- Responsive layout (mobile, tablet, desktop)
- Smooth animations and transitions
- Loading spinners for async operations
- Professional color scheme (Primary: Sky Blue, Accent: Pink)
- Card-based component design
- Sidebar navigation with active states

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS 3 with custom configuration
- **Routing**: React Router v6
- **Icons**: Lucide React
- **State Management**: React Context API
- **Build Tool**: React Scripts (Create React App)

## Project Structure

```
resume/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Card.tsx
│   │   ├── Form.tsx
│   │   ├── ResumeUpload.tsx
│   │   └── AnalysisResults.tsx
│   ├── pages/            # Page components
│   │   ├── LoginPage.tsx
│   │   ├── SignupPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── AnalyzePage.tsx
│   │   ├── HistoryPage.tsx
│   │   └── SettingsPage.tsx
│   ├── context/          # State management
│   │   ├── AuthContext.tsx
│   │   └── AnalysisContext.tsx
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── utils/            # Utility functions
│   │   └── analysisHelper.ts
│   ├── App.tsx           # Main app component
│   ├── index.tsx         # Entry point
│   └── index.css         # Global styles
├── public/
│   └── index.html        # HTML template
├── tailwind.config.js    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── postcss.config.js     # PostCSS configuration
└── package.json          # Dependencies
```

## Getting Started

### Installation

```bash
cd f:\resume
npm install --legacy-peer-deps
```

### Development

```bash
npm start
```

The app will open at `http://localhost:3000`

### Build

```bash
npm run build
```

## Demo Account

- **Email**: demo@example.com
- **Password**: demo123

## Key Components

### Navbar
- Logo and branding
- User profile display
- Logout button
- Mobile menu toggle

### Sidebar
- Navigation menu with active states
- Mobile overlay support
- Pro tips section
- Links to all main pages

### Card Components
- Basic Card for content containers
- StatCard for displaying metrics
- Hover states and animations

### Form Components
- Button with loading states and variants
- Input with error handling
- TextArea with validation

### ResumeUpload
- Drag & drop functionality
- File type validation
- Role selector dropdown
- Job description textarea

### AnalysisResults
- Score display with progress bars
- Skills visualization
- AI recommendations
- Download and share options

## State Management

### AuthContext
- User authentication state
- Login/Signup/Logout functions
- localStorage persistence

### AnalysisContext
- Resume analyses list
- Current analysis tracking
- Upload, select, and delete operations
- Loading states

## Mock Analysis Logic

The application includes mock analysis generation with:
- Role-based skill sets
- Job description keyword matching
- Random scoring for demonstration
- Realistic feedback templates

## Styling Features

- **Custom Tailwind Theme**: Primary (Sky Blue) and Accent (Pink) colors
- **Animations**: Fade in, slide up, smooth transitions
- **Responsive Design**: Mobile-first approach
- **Gradient Accents**: Modern gradient buttons and headers
- **Dark Mode Ready**: Configured for easy dark mode addition

## Features Roadmap

- [ ] Actual AI integration for resume analysis
- [ ] PDF parsing and text extraction
- [ ] Export analysis as PDF report
- [ ] Compare multiple resumes
- [ ] Social sharing
- [ ] Email notifications
- [ ] Premium subscription plan
- [ ] Resume templates
- [ ] Interview preparation guide

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Code splitting with React Router
- Lazy loading components
- LocalStorage for state persistence
- Optimized bundle size with Tailwind CSS purge

## License

MIT

## Support

For issues and feature requests, please contact support@resumeai.com

---

**ResumeAI** - Powered by intelligent resume analysis technology
