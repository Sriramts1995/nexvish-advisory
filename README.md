# Nexvish Advisory - Portfolio App

A modern, responsive React web application for Nexvish Advisory LLP with green color theme, multi-page navigation, and comprehensive service details.

## Features

- ✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- ✅ **Green Color Theme** - Professional branding with green accent colors
- ✅ **Multi-Page Navigation** - Home, Services, Service Details, About Us, Feedback, Contact
- ✅ **Service Details** - Individual pages for each service with educational content
- ✅ **Testimonials** - Client feedback with 5-star ratings
- ✅ **WhatsApp Integration** - Direct WhatsApp contact link
- ✅ **Contact Information** - Multiple email addresses and contact methods
- ✅ **Modern UI** - Built with React, Tailwind CSS, and Lucide icons

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Top navigation bar
│   ├── Footer.jsx          # Footer with contact info
│   ├── ServiceCard.jsx     # Reusable service card component
│   └── TestimonialCard.jsx # Testimonial display component
├── pages/
│   ├── Home.jsx            # Home page with hero and featured services
│   ├── Services.jsx        # All services grid
│   ├── ServiceDetail.jsx   # Individual service detail page
│   ├── AboutUs.jsx         # About company and founder
│   ├── Feedback.jsx        # Client testimonials
│   └── Contact.jsx         # Contact information and form
├── data/
│   └── services.js         # Service data and descriptions
├── App.jsx                 # Main app component with routing
├── main.jsx                # React entry point
└── index.css               # Global styles
```

## Tech Stack

- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Vite** - Fast build tool and dev server

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Navigate to project directory**
   ```bash
   cd d:\AI\nexvish
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will be available at `http://localhost:5173`
   - Vite will display the exact URL in the terminal

## Development

### Running Locally
```bash
npm run dev
```

The development server will hot-reload on file changes.

### Building for Production
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

## Pages Overview

### Home Page
- Hero section with company introduction
- Featured services grid (6 services)
- "Why Choose Us" section
- Call-to-action for WhatsApp contact

### Services Page
- Grid of all 9 services
- Clickable cards linking to individual service pages
- Call-to-action section

### Service Detail Pages
- Comprehensive information about each service
- Educational content (no false numbers)
- "How We Can Help" section
- Related services recommendations
- WhatsApp contact CTA

### About Us Page
- Company mission statement
- Founder bio (Karthik CA)
- Areas of expertise
- Contact information
- Company values

### Feedback Page
- 1-2 client testimonials with 5-star ratings
- "Why Clients Trust Us" section
- Feedback submission CTA

### Contact Page
- Email addresses (cakarthikraju@gmail.com, sravanitsca@gmail.com)
- WhatsApp link (+91 7386963396)
- Quick contact information
- Services overview
- Contact CTA

## Customization

### Colors
Edit `tailwind.config.js` to customize the green color theme:
```javascript
colors: {
  'nexvish-green': '#16a34a',    // Main green
  'nexvish-dark': '#15803d',     // Dark green
  'nexvish-light': '#86efac',    // Light green
}
```

### Services
Edit `src/data/services.js` to add, remove, or modify services.

### Contact Information
Update contact details in:
- `src/components/Footer.jsx`
- `src/pages/AboutUs.jsx`
- `src/pages/Contact.jsx`

## Deployment

### Option 1: Vercel (Recommended for Next.js-like experience)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-detects Vite configuration
5. Set custom domain to nexvish.com
6. Deploy

### Option 2: Netlify
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Connect your GitHub repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Set custom domain to nexvish.com
7. Deploy

### Option 3: Custom Server
1. Build the app: `npm run build`
2. Upload `dist/` folder to your server
3. Configure web server to serve `dist/index.html` for all routes
4. Update domain DNS records

## Deployment to nexvish.com

See `DEPLOYMENT_GUIDE.md` for step-by-step instructions on replacing your Google Sites version with this app.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Optimized bundle size
- Fast page loads with Vite
- Responsive images
- Mobile-first design

## License

© 2024 Nexvish Advisory LLP. All rights reserved.

## Support

For questions or issues, contact:
- Email: cakarthikraju@gmail.com
- Email: sravanitsca@gmail.com
- WhatsApp: +91 7386963396
