# Carloren Website

Professional voice acting portfolio website for Carlos Lorenzo (Carloren), showcasing his extensive dubbing work across series, movies, documentaries, voice-overs, and audiobooks.

## 🎯 Overview

This is a static single-page application that presents the professional voice acting portfolio of Carlos Lorenzo. Built with modern web technologies, the site features a responsive design with dark/light theme support, advanced filtering capabilities, and a clean, industry-standard presentation perfect for showcasing voice acting work.

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - Modern UI library for building user interfaces
- **Vite 8** - Fast build tool and development server
- **React Router DOM 7.9.3** - Client-side routing and navigation
- **CSS3** - Custom styling with CSS variables for theming

### Data
- All portfolio content lives in [`frontend/src/data/doblajes.json`](frontend/src/data/doblajes.json) and is bundled at build time — no backend or database involved. Images/videos are hosted externally (Cloudinary/YouTube) and referenced by URL.

### DevOps & Deployment
- **Netlify** - Static hosting, builds and deploys automatically on push

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Carloren/carloren-website.git
   cd carloren-website
   ```

2. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The site will run on http://localhost:5173

### Production Build
```bash
cd frontend
npm run build
npm run preview # to test the production build locally
```

## 📁 Project Structure

```
carloren-website/
├── 📄 README.md                    # Project documentation
├── 📄 netlify.toml                 # Netlify deployment configuration
│
└── ⚛️ frontend/                    # React application
    ├── 📄 package.json             # Frontend dependencies & scripts
    ├── 📄 vite.config.js           # Vite build configuration
    ├── 📄 index.html               # HTML entry point
    │
    ├── 📁 public/                  # Static public assets
    │   ├── 📄 _headers              # Netlify headers configuration
    │   └── 📄 robots.txt             # Crawlers: search and citing AI yes, AI training no
    │
    └── 📁 src/                     # React source code
        ├── 📄 main.jsx             # Application entry point
        ├── 📄 App.jsx              # Main app component with routing
        ├── 📄 index.css            # Global styles & CSS variables
        │
        ├── 📁 components/          # Reusable React components
        │   ├── 📄 Navbar.jsx       # Navigation with theme toggle
        │   ├── 📄 Footer.jsx       # Site footer
        │   ├── 📄 DubCard.jsx      # Portfolio project card
        │   ├── 📄 BrandCarousel.jsx # Client/company logo carousel (continuous scroll)
        │   └── 📄 ScrollToTop.jsx  # Auto-scroll functionality
        │
        ├── 📁 pages/               # Route page components
        │   ├── 📄 Inicio.jsx       # Home page (featured works)
        │   ├── 📄 Doblajes.jsx     # Full portfolio with filters
        │   ├── 📄 Contacto.jsx     # Contact information page
        │   └── 📄 LegalPage.jsx    # Privacy and cookies, and legal notice
        │
        ├── 📁 data/                # Portfolio content
        │   ├── 📄 doblajes.json    # All dubbing/voice-acting entries
        │   └── 📄 profile.js       # Contact details and public profiles
        │
        ├── 📁 styles/              # Component-specific styles
        │   └── 📄 style.css        # Additional styling
        │
        ├── 📁 utils/               # Utility functions
        │   └── 📄 translations.js # Language/translation helpers
        │
        └── 📁 assets/              # Static media assets
            ├── 📁 images/          # Site branding (logo, favicon)
            └── 📁 logos/           # Brand and company logos
```

## ✨ Features

### Core Functionality
- **Portfolio Showcase**: Browse voice acting work categorized by type:
  - 📺 **Series** - TV show dubbing projects
  - 🎬 **Películas** - Movie dubbing work
  - 📚 **Documentales** - Documentary narrations
  - 🎤 **Locuciones** - Voice-over work and commercials
  - 📖 **Audiolibros** - Audiobook narrations
  - 🎮 **Videojuegos** - Video game dubbing work

### User Experience & Features
- 🌟 **Featured Works**: Carefully curated important projects displayed on homepage
- 🌓 **Theme Toggle**: Seamless dark/light mode switching with localStorage persistence
- 📱 **Responsive Design**: Mobile-first approach ensuring optimal viewing on all devices
- 🔍 **Advanced Filtering**: Client-side filtering by category, year, and importance
- ⚡ **Optimized Performance**: Vite-powered build, fully static, no backend round-trip
- 🎨 **Professional UI**: Clean, modern design that highlights the portfolio content
- 🎯 **Intuitive Navigation**: User-friendly interface designed for casting directors and industry professionals

### Technical Features
- 🏢 **Brand Integration**: Continuously scrolling carousel showcasing collaboration with major networks and companies
- 🔄 **Real-time Filtering**: Client-side filtering with instant results, no network requests
- 🗂️ **Category Management**: Organized content across multiple voice acting disciplines

## 🛣️ Application Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Inicio.jsx` | Home page with featured/important works |
| `/proyectos` | `Doblajes.jsx` | Complete portfolio, "Proyectos" (opens the Series tab) |
| `/proyectos/:categoria` | `Doblajes.jsx` | One category tab: `series`, `peliculas`, `documentales`, `locuciones`, `audiolibros`, `videojuegos` |
| `/contacto` | `Contacto.jsx` | Contact information and form |
| `/privacidad` | `LegalPage.jsx` | Privacy and cookies (linked from the footer and from YouTube videos) |
| `/aviso-legal` | `LegalPage.jsx` | Legal notice: owner, intellectual property and terms of use, linked from the footer |

Every route also exists in English under `/en` (`/en`, `/en/proyectos/series`…): the URL sets the language ([`frontend/src/utils/locale.js`](frontend/src/utils/locale.js)), and the language menu goes to the same page in the other one. Choosing English is remembered, so a later visit to a Spanish URL opens its English version. The works page used to be `/doblajes`: those URLs (and their categories) redirect to `/proyectos` with a 301 (`WORKS_PATH` and `OLD_WORKS_PATH` in `categories.js`).

Each page's title, description and URL live in [`frontend/src/utils/seo.js`](frontend/src/utils/seo.js), and the categories in [`frontend/src/data/categories.js`](frontend/src/data/categories.js). On every build, `frontend/plugins/prerenderPages.js` writes each page's own HTML in each language with those tags (so link previews on WhatsApp, LinkedIn, etc. show the right page), Netlify's `_redirects` and `sitemap.xml`. Each category's preview image is drawn by Cloudinary from its first covers in "Destacados" order ([`shareImage.js`](frontend/src/utils/shareImage.js)), over the `carloren_og_base` image uploaded there; the other pages share `page_logo.jpg`. A new category only needs adding to `categories.js` and its translations; a new page in `App.jsx` also needs adding to `PAGE_PATHS` in `seo.js`.

Search engines and AI assistants (ChatGPT, Claude, Perplexity…) don't run JavaScript, so the build also writes into each page, from the same data ([`frontend/plugins/staticContent.js`](frontend/plugins/staticContent.js)):
- **Its content as HTML**, inside `#root`: presentation, "About me" and FAQ, works with character and year, and contact. React replaces it when it starts; with JavaScript on it's never shown (the `js` class in `index.html` hides it before the first paint).
- **Structured data** (schema.org JSON-LD): Carlos Lorenzo as a person, with his profiles (`sameAs`, ElDoblaje.com included), the home page's FAQ, and on each category every work with his character and year.
- **[`/llms.txt`](https://carlorenvoice.com/llms.txt)**: a summary of the site for AI assistants, with every work and the contact details.

The home page's "About me" and FAQ texts (`about`) and the legal pages' (`privacy` and `legal`) live in `translations.js`, in both languages. They accept `*Title*` (italics, for works) and `[text](/path or URL)` (links), and `{email}`, `{legalName}` and the paths (`{worksPath}`, `{contactPath}`, `{privacyPath}`, `{legalPath}`) are filled in automatically ([`frontend/src/utils/richText.js`](frontend/src/utils/richText.js)). In "About me", "more than {works} projects" comes from `doblajes.json`, rounded down to tens ([`about.js`](frontend/src/utils/about.js)). The photo is `carloren_sobre_mi` in Cloudinary (uploaded without its metadata), which crops it around the face: it sits on the left of the first paragraph, in two columns at every size, filling the paragraph's height (`object-fit: cover`). The menu's "About me" goes to that section (`/#sobre-mi`).

**Privacy and cookies:** the site uses no cookies, analytics or advertising, so it needs no banner. It only stores in the browser the preferences visitors choose (`theme` when they change the theme, `language` when they pick English). YouTube videos load when played, in privacy-enhanced mode, and carry a notice linking to `/privacidad#youtube`, since YouTube stores data in the browser once it plays. Anything new that stores data (analytics, another player, a form…) has to go on the privacy page, and may need consent.

**Legal notice:** the owner's full name, email and website (the full name lives in [`profile.js`](frontend/src/data/profile.js)), plus intellectual property and terms of use. It shows no tax ID or address: the site is informative and sells nothing. Pages with `noindex` in `seo.js` are left out of the sitemap.

Email, WhatsApp, Telegram and social links live in [`frontend/src/data/profile.js`](frontend/src/data/profile.js): the contact page and all of the above read them from there.

[`frontend/public/robots.txt`](frontend/public/robots.txt) lets in search engines and the AI assistants that search and cite their sources (ChatGPT, Claude, Perplexity, Gemini…), and shuts out the crawlers that only collect content to train AI (GPTBot, ClaudeBot, Common Crawl…), in line with the PASAVE clause. `Google-Extended` is allowed on purpose: besides training Gemini, it decides whether the Gemini app can use the site to answer. It only covers carlorenvoice.com: the audio and video live on Cloudinary and YouTube.

## 📊 Adding a new work

There is no database or API to update. Edit [`frontend/src/data/doblajes.json`](frontend/src/data/doblajes.json) directly and add a new entry:

```json
{
  "id": 163,
  "title": "Project title",
  "year": 2026,
  "month": 3,
  "category": "Series",
  "image": "https://res.cloudinary.com/.../image.jpg",
  "video": "",
  "mainCharacter": "Character (Original actor)",
  "important": 1
}
```

- `id`: next free number (use the highest existing `id` + 1).
- `month` (optional, 1–12): not displayed; only used to order works within the same year. Order is year → month → `id` (newest first), and works without a month go after those that have one.
- `category`: must exactly match one of `Series`, `Películas`, `Documentales`, `Locuciones`, `Audiolibros`, `Videojuegos`.
- `image` / `video`: upload the asset to Cloudinary (or link a YouTube embed) and paste the resulting URL. `video` takes visual priority over `image` when both are present. Upload the image at its original size: the site asks Cloudinary for copies as wide as each card (`frontend/src/utils/images.js`).
- Own audio or video: if `video` is a Cloudinary file (`https://res.cloudinary.com/.../video/upload/....mp4` or `.mp3`), it plays in the site's own player (one click, real pause, ±10 s, vertical videos shown whole). Upload it with `node scripts/cloudinary.mjs upload <file|url> --type video` (audio is uploaded as `video` too). Audio is served loudness-normalised and in the best format for each browser.
- `poster` (optional): the cover image of the video or audio; `image` is used when missing (for audiobooks, their banner). To use a frame of the Cloudinary video itself: `https://res.cloudinary.com/<cloud>/video/upload/so_10,h_480,c_limit,q_auto,f_auto/<public_id>.jpg` (`so_10` = second 10).
- `important`: `1` to feature it on the homepage, `0` otherwise.
- Check: `npm run build` (and `npm run dev`, in the terminal and over the page) checks the file and, if something is wrong (a missing or misspelt field, a repeated `id`, an invalid category or month, a local image that doesn't exist, a YouTube video not in the `https://www.youtube.com/embed/<id>` form…), the build stops and says which work to fix (`frontend/plugins/validateWorks.js`).

Commit and push — Netlify rebuilds automatically.

## 🎨 Styling & Themes

### CSS Custom Properties
The application uses CSS custom properties for theme switching:

**Light Theme:**
- Primary colors with high contrast
- Clean, professional appearance

**Dark Theme:**
- Dark backgrounds with light text
- Reduced eye strain for night viewing

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

The site is a static build deployed on **Netlify**:
- Build command: `cd frontend && npm ci && npm run build`
- Publish directory: `frontend/dist`
- Deploys automatically on every push (configured in `netlify.toml`)
- Routes and the 404 page are served by the `_redirects` file the build generates

### Environment
- **Node.js**: version 22 (specified in `netlify.toml`)

## 🤝 Contributing

We welcome contributions to improve the Carloren Website! Please follow these guidelines:

### Getting Started
1. **Fork** the repository to your GitHub account
2. **Clone** your fork locally: `git clone https://github.com/yourusername/carloren-website.git`
3. **Create** a feature branch: `git checkout -b feature/your-feature-name`

### Development Workflow
1. Make your changes following the existing code style
2. Test your changes thoroughly
3. Update documentation if necessary
4. **Commit** your changes: `git commit -am 'Add: brief description of your feature'`
5. **Push** to your branch: `git push origin feature/your-feature-name`
6. **Submit** a Pull Request with a clear description of your changes

### Code Style Guidelines
- Use consistent indentation (2 spaces for JavaScript/CSS)
- Follow React best practices and hooks patterns
- Write descriptive commit messages
- Include comments for complex logic

## 📄 License

This project is proprietary software owned by Carlos Lorenzo (Carloren). All rights reserved. No part of this software may be reproduced, distributed, or transmitted without explicit written permission from the owner.

## 📞 Contact & Support

**Professional Inquiries**: Visit [/contacto](frontend/src/pages/Contacto.jsx) page on the website

**Technical Support**: For technical issues or questions about this project implementation

**Social Media**: Connect with Carlos Lorenzo through the links provided on the website

---

*Crafted with ❤️ to showcase world-class voice acting talent* • **Updated August 2026**
