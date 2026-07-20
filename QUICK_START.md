# Quick Start Guide - Nexvish Advisory App

## 🚀 Get Started in 5 Minutes

### Step 1: Install Node.js (One-time setup)
1. Download from [nodejs.org](https://nodejs.org) (LTS version)
2. Install and restart your computer

### Step 2: Install Dependencies
Open Command Prompt/PowerShell in the project folder:
```bash
cd d:\AI\nexvish
npm install
```

### Step 3: Run Locally
```bash
npm run dev
```

You'll see:
```
Local: http://localhost:5173
```

### Step 4: Open in Browser
Click the link or go to `http://localhost:5173`

---

## 📝 What You Can Do Now

- ✅ View all pages (Home, Services, About, Feedback, Contact)
- ✅ Click service cards to see details
- ✅ Test WhatsApp and email links
- ✅ Test on mobile (use your phone on same WiFi)
- ✅ Make code changes and see them instantly

---

## 🛠️ Making Changes

### Edit Service Details
File: `src/data/services.js`
- Add/remove services
- Update descriptions

### Edit Page Content
Files in `src/pages/`:
- `Home.jsx` - Home page
- `Services.jsx` - Services list
- `AboutUs.jsx` - About section
- `Feedback.jsx` - Testimonials
- `Contact.jsx` - Contact info

### Change Colors
File: `tailwind.config.js`
- Modify green color values

### Update Contact Info
Search for these in the files:
- `cakarthikraju@gmail.com`
- `sravanitsca@gmail.com`
- `7386963396`

---

## 🚢 Deploy to Live

When ready, follow `DEPLOYMENT_GUIDE.md` for:
1. Testing locally ✅ (you're here)
2. Deploying to Vercel/Netlify
3. Connecting nexvish.com domain
4. Going live

---

## ⚡ Useful Commands

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run preview  # Preview production build
```

---

## 💡 Tips

- **Hot Reload**: Changes save automatically while dev server runs
- **Mobile Testing**: Use your phone on same WiFi, visit `http://[your-ip]:5173`
- **Browser DevTools**: Press F12 to inspect and debug
- **Stop Server**: Press Ctrl+C in terminal

---

## 📞 Need Help?

See `DEPLOYMENT_GUIDE.md` for detailed instructions on deployment.

Happy coding! 🎉
