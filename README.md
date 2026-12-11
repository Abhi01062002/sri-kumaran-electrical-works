# Sri Kumaran Electrical Works — Corporate Website

Premium, responsive static corporate website for **Sri Kumaran Electrical Works**, TNEB Government Approved 'A' Grade Electrical Contractors based in Manapparai, Trichy District, Tamil Nadu, India.

## Tech Stack

- **React.js** (with **Vite**)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide Icons** (`lucide-react`)
- **Static Architecture** (No backend, database, or paid APIs required)

## Project Structure

```text
sri-kumaran-electrical-works/
├── index.html                   # SEO metadata, Open Graph & LocalBusiness JSON-LD
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg              # Custom SKE vector emblem
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css                # Theme palette, engineering grid, smooth animations
    ├── assets/images/           # Local optimized engineering photography
    ├── hooks/
    │   └── useScrollReveal.js   # IntersectionObserver scroll reveal hook
    ├── data/
    │   ├── companyData.js       # Verified company details, services, expertise
    │   ├── projectsData.js      # Editable portfolio/capability gallery placeholders
    │   └── images.js            # Central image asset imports
    └── components/
        ├── Logo.jsx             # Custom SKE SVG corporate logo
        ├── Navbar.jsx           # Sticky navbar, mobile drawer, Call Now CTA
        ├── Hero.jsx             # Full-width hero with overlay & trust indicator
        ├── About.jsx            # Two-column corporate overview
        ├── Services.jsx         # 6 service cards with icons & imagery
        ├── Expertise.jsx        # Core engineering expertise pillars
        ├── WhyChooseUs.jsx      # Verified contractor credentials & capabilities
        ├── Projects.jsx         # Filterable gallery with lightbox modal
        ├── Contact.jsx          # Click-to-call, WhatsApp, email, Maps & static enquiry form
        ├── Footer.jsx           # Corporate footer with verified details & GSTIN
        └── FloatingActions.jsx  # Floating WhatsApp, mobile Call button & Back-to-top
```

## Updating Project Gallery Photographs

The **Projects & Capability Gallery** (`src/data/projectsData.js`) currently uses representative engineering placeholder visuals. To replace them with actual completed site photographs:

1. Place your site photos in `src/assets/images/`.
2. Export them in `src/data/images.js`.
3. Update the titles, categories, scopes, and descriptions in `src/data/projectsData.js`.

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

Production assets are output to the `dist/` directory.

## Free Static Hosting Deployment

This project builds into pure static files (`dist/`) and can be hosted for free on:

### Option 1: Netlify (Drag & Drop or Git)
1. Run `npm run build`.
2. Log in to [Netlify](https://www.netlify.com/) and drag the `dist/` folder into **Sites -> Add new site -> Deploy manually**, or connect your Git repository with:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

### Option 2: Vercel
1. Install Vercel CLI (`npm i -g vercel`) or connect your repository at [Vercel](https://vercel.com/).
2. Framework preset: **Vite** | Build command: `npm run build` | Output directory: `dist`.

### Option 3: Cloudflare Pages
1. Connect your repository in **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages**.
2. Build command: `npm run build` | Build output directory: `dist`.

### Option 4: GitHub Pages
1. Set `base: '/<your-repo-name>/'` in `vite.config.js` if deploying to a repository subpath.
2. Run `npm run build` and publish the `dist/` directory using GitHub Actions or `gh-pages`.
