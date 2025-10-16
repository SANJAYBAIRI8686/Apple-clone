# Apple Clone - Next.js Project

A pixel-perfect replica of Apple's website built with Next.js, React, and Tailwind CSS.

## 🚀 Deployment on Netlify

### Method 1: Deploy via Netlify Dashboard

1. **Build the project locally:**
   ```bash
   npm run build
   ```

2. **Go to [Netlify](https://netlify.com) and sign up/login**

3. **Drag and drop the `.next` folder** directly onto the Netlify dashboard

4. **Your site will be deployed automatically!**

### Method 2: Deploy via Git (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Netlify:**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Use these build settings:
     - **Build command:** `npm run build`
     - **Publish directory:** `.next`

### Method 3: Deploy via Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod --dir=.next
   ```

## 📁 Project Structure

```
├── app/
│   ├── page.js              # Homepage
│   ├── iphone/page.tsx      # iPhone page
│   ├── ipad/page.js         # iPad page
│   ├── store/page.js        # Store page
│   └── globals.css          # Global styles
├── components/
│   ├── Header.js            # Navigation
│   └── Footer.js            # Footer
├── public/
│   ├── Apple Home page/     # Homepage images
│   ├── apple iphone/        # iPhone images
│   ├── apple-ipad/          # iPad images
│   └── Apple store/         # Store images
├── netlify.toml             # Netlify configuration
├── _redirects               # URL redirects
└── next.config.js           # Next.js configuration
```

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## ✨ Features

- **Responsive Design** - Works on all devices
- **Apple-style Navigation** - Fixed navbar with blur effect
- **Multiple Pages** - Home, iPhone, iPad, Store
- **Optimized Images** - Next.js Image component
- **Modern CSS** - Tailwind CSS with custom modules
- **Static Export** - Ready for Netlify deployment

## 🎨 Pages

- **Homepage** (`/`) - Apple homepage replica
- **iPhone** (`/iphone`) - iPhone product showcase
- **iPad** (`/ipad`) - iPad product showcase  
- **Store** (`/store`) - Apple Store page

## 📱 Responsive Breakpoints

- **Desktop:** 1024px+
- **Tablet:** 768px - 1023px
- **Mobile:** 320px - 767px

## 🚀 Live Demo

Once deployed, your site will be available at: `https://your-site-name.netlify.app`