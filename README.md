# CodeUnCode 2026 - Event Website

A modern, responsive single-page website for the CodeUnCode 2026 coding competition and innovation festival.

## 🚀 Features

- **Modern React Architecture**: Built with React 18 functional components
- **Smooth Animations**: Powered by Framer Motion for beautiful transitions and scroll animations
- **Responsive Design**: Mobile-first approach using TailwindCSS
- **Interactive Sections**:
  - Hero section with animated background
  - Event details with highlight cards
  - Timeline with sequential animations
  - Sponsors grid with tier-based layout
  - Contact form with organizer information

## 🛠️ Tech Stack

- **React 18.2** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **TailwindCSS 3.3** - Utility-first CSS framework
- **Framer Motion 10** - Production-ready animation library
- **PostCSS & Autoprefixer** - CSS processing

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
codeuncode-2026/
├── src/
│   ├── components/
│   │   ├── Hero.jsx           # Hero section with title and tagline
│   │   ├── EventDetails.jsx   # Event description and highlights
│   │   ├── Timeline.jsx       # Important dates with animations
│   │   ├── Sponsors.jsx       # Sponsor grid (Platinum/Gold/Silver)
│   │   └── Contact.jsx        # Contact form and organizers
│   ├── App.jsx                # Main app with navigation and layout
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles and Tailwind imports
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # TailwindCSS configuration
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## 🎨 Key Features Explained

### Responsive Design
- Mobile-first approach with breakpoints (sm, md, lg)
- Flexible grid layouts that adapt to screen sizes
- Touch-friendly interactive elements

### Animations
- **Hero Section**: Animated gradient background with floating elements
- **Event Cards**: Staggered fade-in animations on scroll
- **Timeline**: Sequential animations for timeline items
- **Hover Effects**: Scale and shadow transitions on interactive elements
- **Scroll Indicator**: Animated arrow in hero section
- **Scroll to Top**: Appears after scrolling down

### TailwindCSS Classes Examples
- `bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900` - Gradient backgrounds
- `rounded-2xl shadow-xl` - Rounded cards with shadows
- `hover:scale-105 transition-all duration-300` - Smooth hover effects
- `grid grid-cols-1 md:grid-cols-3 gap-8` - Responsive grid layouts

### Framer Motion Animations
- `initial`, `animate`, `exit` props for enter/exit animations
- `useInView` hook for scroll-triggered animations
- `staggerChildren` for sequential animations
- `whileHover` and `whileTap` for interactive feedback

## 🎯 Customization

### Changing Colors
Edit the gradient colors in component files or add custom colors in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      'custom-purple': '#9333ea',
      'custom-blue': '#3b82f6',
    }
  }
}
```

### Adding Sections
1. Create a new component in `src/components/`
2. Import and add it to `App.jsx`
3. Add navigation link in the navbar

### Modifying Content
- Event details: Edit `EventDetails.jsx`
- Timeline dates: Edit `Timeline.jsx`
- Sponsors: Edit `Sponsors.jsx`
- Contact info: Edit `Contact.jsx`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is created for CodeUnCode 2026 event.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Built with ❤️ using React, TailwindCSS, and Framer Motion**
