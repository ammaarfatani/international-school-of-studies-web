# International School of Studies - Website

A modern, production-ready Single Page Application (SPA) built with React, Vite, and Tailwind CSS.

## 🚀 Features

- ✅ Fully responsive design (mobile-first approach)
- ✅ Modern UI with smooth animations (Framer Motion)
- ✅ SEO optimized (React Helmet Async)
- ✅ Performance optimized (Code splitting, lazy loading)
- ✅ Clean, modular architecture
- ✅ Reusable components
- ✅ Multi-step admission form
- ✅ Interactive mega menu navigation
- ✅ Mobile-friendly drawer menu
- ✅ WhatsApp floating button
- ✅ Contact form with validation
- ✅ Fee structure with toggle views
- ✅ Faculty directory with search/filter
- ✅ Student achievements showcase
- ✅ Media & events gallery
- ✅ Resource download center

## 📦 Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **SEO:** React Helmet Async

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```
   Production files will be in the `dist` folder

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
international-school-spa/
├── public/
│   └── assets/
│       ├── images/     # Add school images here
│       ├── videos/     # Add videos here
│       └── documents/  # Add downloadable PDFs here
├── src/
│   ├── components/     # Reusable components
│   │   ├── LoadingSpinner.jsx
│   │   ├── MegaMenu.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SEO.jsx
│   │   └── WhatsAppButton.jsx
│   ├── layout/         # Layout components
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── Layout.jsx
│   ├── pages/          # Page components
│   │   ├── About.jsx
│   │   ├── Academics.jsx
│   │   ├── Achievements.jsx
│   │   ├── Admissions.jsx
│   │   ├── Contact.jsx
│   │   ├── Faculty.jsx
│   │   ├── FeeStructure.jsx
│   │   ├── Home.jsx
│   │   ├── MediaEvents.jsx
│   │   └── Resources.jsx
│   ├── sections/       # Home page sections
│   │   ├── AcademicsPreview.jsx
│   │   ├── CTASection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── NewsEventsPreview.jsx
│   │   ├── StatsSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   ├── WelcomeSection.jsx
│   │   └── WhyChooseUs.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: { ... },  // Main brand color
  accent: { ... },   // Accent/highlight color
}
```

### Fonts
Fonts are loaded from Google Fonts in `index.html`:
- Display: Playfair Display (serif)
- Body: Outfit (sans-serif)

### Content
Replace placeholder content in:
- Pages: `src/pages/*.jsx`
- Sections: `src/sections/*.jsx`

### Images
Add actual images to:
- `public/assets/images/` - School photos, events, etc.
- Update image paths in components

### Contact Information
Update in:
- `src/layout/Footer.jsx`
- `src/layout/Header.jsx`
- `src/pages/Contact.jsx`
- `src/components/WhatsAppButton.jsx`

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ⚡ Performance

- Code splitting enabled
- Lazy loading for routes
- Optimized bundle size
- Fast initial load
- Lighthouse score optimized

## 🔧 Environment Variables

Create `.env` file if needed:
```
VITE_API_URL=your_api_url
VITE_SITE_URL=https://www.iss.edu.pk
```

## 📄 License

This project is created for International School of Studies.

## 🤝 Support

For support or customization requests, contact the development team.

---

**Built with ❤️ for International School of Studies**
