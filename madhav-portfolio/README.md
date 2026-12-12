# Madhav Dodiya — Personal Portfolio

A modern, responsive personal portfolio for **Madhav Dodiya** (Full Stack Developer | MERN Stack Developer), built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

**Live Site:** [https://madhavportfolio.vercel.app](https://madhavportfolio.vercel.app)

## Tech Stack

- **Framework:** React 18 + Vite 6
- **Styling:** Tailwind CSS 3 + PostCSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel

## Project Structure

```text
madhav-personal-portfolio/
└── madhav-portfolio/
    ├── public/
    │   ├── favicon.svg
    │   ├── profile.jpg
    │   └── profile-placeholder.svg
    ├── src/
    │   ├── App.jsx
    │   ├── data.js
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## Run Locally

```bash
cd madhav-portfolio
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Customization

1. Update profile details, skills, projects, services, experience, and education in `src/data.js`.
2. Replace `public/profile.jpg` (or update the image path in `src/App.jsx`) with your profile photo.
3. Add your latest resume at `public/resume.pdf` if you want the resume button to serve a local PDF.
4. **Contact form:** By default, the contact form uses a `mailto:` fallback. For direct form delivery, configure EmailJS credentials in a local `.env` file based on `.env.example`, install `@emailjs/browser`, and enable the integration in `src/App.jsx`.

## Deploy to Vercel

1. Import the GitHub repository (`MadhavDodiya/madhavportfolio`) into Vercel.
2. Set **Root Directory** to `madhav-portfolio`.
3. Keep the Vite defaults:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy — no backend or database is required.

## Contact

- **GitHub:** [github.com/MadhavDodiya](https://github.com/MadhavDodiya)
- **LinkedIn:** [linkedin.com/in/madhav-dodiya-510809233](https://www.linkedin.com/in/madhav-dodiya-510809233/)
- **Email:** madhavdodiya2017@gmail.com
