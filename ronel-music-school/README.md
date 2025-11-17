# RONEL School of Music - Website

A fully responsive, modern, high-end website for RONEL School of Music built with React, TailwindCSS, and Framer Motion.

## 🎵 Features

- **Modern Design**: Dark + gold theme with elegant, clean UI
- **Fully Responsive**: Works perfectly on all devices (mobile, tablet, desktop)
- **Smooth Animations**: Fade-ins, scroll interactions, and hover effects using Framer Motion
- **5 Complete Pages**:
  - Home (Hero, courses overview, learning options, testimonials)
  - About (Story, mission & vision, values, why choose us)
  - Courses (Guitar, Piano, Vocal, Music Production with detailed info)
  - Pricing (In-school, home-to-home, online lessons with pricing tables)
  - Contact (Contact form with validation, contact info, social links)

## 🛠️ Tech Stack

- **React** - Frontend framework
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing

## 📁 Project Structure

```
ronel-music-school/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation bar with mobile menu
│   │   ├── Footer.js          # Footer with links and social media
│   │   └── Button.js          # Reusable button component
│   ├── pages/
│   │   ├── Home.js            # Home page
│   │   ├── About.js           # About page
│   │   ├── Courses.js         # Courses page
│   │   ├── Pricing.js         # Pricing page
│   │   └── Contact.js         # Contact page with form
│   ├── App.js                 # Main app component with routing
│   ├── index.css              # Global styles with Tailwind
│   └── index.js               # Entry point
├── tailwind.config.js         # Tailwind configuration
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd ronel-music-school
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Build for Production

To create an optimized production build:

```bash
npm run build
```

The build files will be in the `build/` directory.

## 🎨 Customization

### Colors

The color scheme is defined in `tailwind.config.js`. The main colors are:
- **Gold**: Primary accent color (gold-400 to gold-600)
- **Gray**: Background colors (gray-800, gray-900, black)

### Content

To update content:
- **Home page**: Edit `src/pages/Home.js`
- **About page**: Edit `src/pages/About.js`
- **Courses**: Edit `src/pages/Courses.js`
- **Pricing**: Edit `src/pages/Pricing.js`
- **Contact info**: Edit `src/pages/Contact.js` and `src/components/Footer.js`

### Fonts

The website uses:
- **Playfair Display** - For headings (elegant serif)
- **Inter** - For body text (modern sans-serif)

Fonts are loaded from Google Fonts in `src/index.css`.

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ✨ Key Features

### Navigation
- Sticky navbar with scroll effect
- Mobile-friendly hamburger menu
- Active page highlighting

### Animations
- Fade-in on scroll
- Hover effects on cards and buttons
- Smooth page transitions

### Form Validation
- Contact form with client-side validation
- Error messages for invalid inputs
- Success message on submission

### SEO-Friendly
- Semantic HTML structure
- Proper heading hierarchy
- Meta tags ready for customization

## 🔧 Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (not recommended)

## 📝 Notes

- The contact form currently logs to console. Integrate with a backend API or service like EmailJS for actual email sending.
- Google Maps integration is a placeholder. Add your actual Google Maps embed code in `src/pages/Contact.js`.
- Social media links are placeholders. Update with actual URLs.
- Images are represented with emojis for demonstration. Replace with actual images as needed.

## 🎯 Future Enhancements

- Add actual Google Maps integration
- Connect contact form to email service
- Add image gallery for facilities
- Implement student portal
- Add blog section
- Integrate online booking system

## 📄 License

This project is created for RONEL School of Music.

## 🤝 Support

For questions or support, contact: info@ronelmusic.com

---

Built with ❤️ for RONEL School of Music
