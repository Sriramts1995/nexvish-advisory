# Nexvish Advisory - Deployment Guide (Layman's Terms)

This guide will help you replace your current Google Sites portfolio with the new Nexvish Advisory app on nexvish.com.

---

## 📋 Step-by-Step Deployment Process

### PHASE 1: Test Locally (Your Computer)

**Goal**: Make sure the app works before uploading to the internet.

#### Step 1.1: Install Node.js
1. Go to [nodejs.org](https://nodejs.org)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the instructions
4. Restart your computer after installation

#### Step 1.2: Set Up the App
1. Open Command Prompt or PowerShell
2. Navigate to the project folder:
   ```
   cd d:\AI\nexvish
   ```
3. Install dependencies (this downloads required libraries):
   ```
   npm install
   ```
   This may take 2-5 minutes. Wait for it to complete.

#### Step 1.3: Run Locally
1. Start the development server:
   ```
   npm run dev
   ```
2. You'll see a message like:
   ```
   Local: http://localhost:5173
   ```
3. Open your browser and go to `http://localhost:5173`
4. Test all pages:
   - Home page
   - Services page
   - Individual service pages
   - About Us page
   - Feedback page
   - Contact page
   - WhatsApp links
   - Email links

#### Step 1.4: Test on Mobile
1. Find your computer's IP address (shown in the dev server output)
2. On your phone, go to `http://[your-ip]:5173`
3. Test that everything looks good on mobile

**✅ When satisfied, proceed to Phase 2**

---

### PHASE 2: Prepare for Deployment (Choose One Option)

You have 3 options. **Option A (Vercel) is easiest and free.**

#### OPTION A: Deploy with Vercel (Recommended - Easiest)

**What is Vercel?** It's a free hosting service that automatically deploys your app whenever you update the code.

##### Step 2A.1: Create GitHub Account
1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Create a free account
4. Verify your email

##### Step 2A.2: Upload Your Code to GitHub
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `nexvish-advisory`
3. Description: `Nexvish Advisory Portfolio App`
4. Click "Create repository"
5. Follow the instructions to upload your code:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/nexvish-advisory.git
   git push -u origin main
   ```
   (Replace YOUR-USERNAME with your GitHub username)

##### Step 2A.3: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign up" and choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub
4. Click "Import Project"
5. Select your `nexvish-advisory` repository
6. Click "Import"
7. Vercel will automatically detect the Vite configuration
8. Click "Deploy"
9. Wait for deployment to complete (2-3 minutes)
10. You'll get a URL like `nexvish-advisory.vercel.app`

**✅ Your app is now live on the internet!**

---

#### OPTION B: Deploy with Netlify (Alternative)

**What is Netlify?** Similar to Vercel, it's a free hosting service.

##### Step 2B.1: Create GitHub Account (if not done)
Follow Step 2A.1 above

##### Step 2B.2: Upload Code to GitHub (if not done)
Follow Step 2A.2 above

##### Step 2B.3: Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "Sign up" and choose "GitHub"
3. Authorize Netlify
4. Click "Add new site" → "Import an existing project"
5. Select your GitHub repository
6. Build command: `npm run build`
7. Publish directory: `dist`
8. Click "Deploy site"
9. Wait for deployment (2-3 minutes)
10. You'll get a URL like `nexvish-advisory.netlify.app`

**✅ Your app is now live on the internet!**

---

#### OPTION C: Deploy to Custom Server (Advanced)

If you have your own server or hosting account:

1. Build the production version:
   ```
   npm run build
   ```
2. This creates a `dist` folder with all the files
3. Upload the `dist` folder to your server's public directory
4. Configure your web server (Apache/Nginx) to serve `dist/index.html` for all routes
5. Set up SSL certificate (Let's Encrypt is free)

---

### PHASE 3: Connect Your Domain (nexvish.com)

Now you'll point nexvish.com to your new app.

#### Step 3.1: Access Your Domain Registrar
1. Go to where you bought nexvish.com (GoDaddy, Namecheap, etc.)
2. Log in to your account
3. Find "Manage Domains" or "My Domains"
4. Click on nexvish.com

#### Step 3.2: Update DNS Records

**If using Vercel:**
1. In Vercel dashboard, go to your project settings
2. Go to "Domains"
3. Add domain: `nexvish.com`
4. Vercel will show you DNS records to add
5. Go back to your domain registrar
6. Find "DNS Settings" or "Nameservers"
7. Add the records Vercel provided
8. Wait 5 minutes to 48 hours for DNS to update

**If using Netlify:**
1. In Netlify, go to "Domain settings"
2. Click "Add custom domain"
3. Enter `nexvish.com`
4. Netlify will show you nameservers
5. Go to your domain registrar
6. Change nameservers to Netlify's nameservers
7. Wait for DNS to update

**If using custom server:**
1. Find "DNS Settings" or "Nameservers" in your registrar
2. Point to your server's IP address
3. Or update A record to your server's IP

#### Step 3.3: Verify Domain
1. After 5-30 minutes, try visiting `http://nexvish.com`
2. You should see your new app
3. SSL certificate will be automatically set up (takes a few minutes)
4. After a few minutes, `https://nexvish.com` should work

**✅ Your app is now live at nexvish.com!**

---

### PHASE 4: Remove Old Google Sites Version

Once you've verified that nexvish.com is working with your new app:

1. Go to [sites.google.com](https://sites.google.com)
2. Find your Nexvish Advisory site
3. Click the three dots menu
4. Click "Delete"
5. Confirm deletion

**Note**: You can keep the old site for a few days to ensure everything is working before deleting.

---

### PHASE 5: Post-Deployment Checklist

After deployment, verify everything works:

- [ ] Home page loads
- [ ] All navigation links work
- [ ] Services page displays all 9 services
- [ ] Individual service pages load correctly
- [ ] About Us page shows founder info
- [ ] Feedback page displays testimonials
- [ ] Contact page shows all contact info
- [ ] WhatsApp links work
- [ ] Email links work
- [ ] Mobile responsive (test on phone)
- [ ] HTTPS/SSL is active (green lock icon)
- [ ] No broken images or styling

---

## 🔄 Making Updates After Deployment

The beauty of this setup is that updates are automatic!

### To Update Your App:
1. Make changes to your code locally
2. Test with `npm run dev`
3. Commit and push to GitHub:
   ```
   git add .
   git commit -m "Description of changes"
   git push
   ```
4. Vercel/Netlify automatically deploys the new version
5. Your live site updates within 1-2 minutes

---

## 🆘 Troubleshooting

### Domain not working after 30 minutes
- **Solution**: DNS propagation can take up to 48 hours. Wait a bit longer.
- Check your DNS settings are correct in the registrar

### App shows old Google Sites version
- **Solution**: Clear your browser cache (Ctrl+Shift+Delete)
- Try in an incognito/private window

### HTTPS not working
- **Solution**: Wait 5-10 minutes for SSL certificate to be issued
- If still not working, check domain is properly connected

### App looks broken on mobile
- **Solution**: Check responsive design in browser DevTools (F12)
- Test on actual phone

### WhatsApp links not working
- **Solution**: Make sure WhatsApp is installed on the device
- Links should open WhatsApp automatically

---

## 📞 Support

If you need help:
- Email: cakarthikraju@gmail.com
- WhatsApp: +91 7386963396

---

## Summary

**Quick Timeline:**
- Local testing: 15-30 minutes
- GitHub setup: 10 minutes
- Vercel/Netlify deployment: 5-10 minutes
- DNS update: 5 minutes to 48 hours
- **Total: Less than 1 hour to go live!**

Your new Nexvish Advisory app will be live at nexvish.com and automatically updated whenever you make changes!
