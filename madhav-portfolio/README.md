# Madhav Dodiya — Personal Portfolio

A frontend-only personal portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Personalise before publishing

1. Update the email, LinkedIn and GitHub URLs in `src/data.js`.
2. Add your real profile photo at `public/profile.jpg` (or change the image path in `src/App.jsx`).
3. Add your latest resume as `public/resume.pdf`. The resume button is wired to this file.
4. Replace project preview images in `src/data.js` with real screenshots from your projects.
5. Verify every project feature and your exact contribution before publishing.

## Contact form

By default, the contact form uses a `mailto:` fallback. For direct form delivery, create an EmailJS account and add the three public EmailJS values to a local `.env` file using `.env.example` as a guide. Install the EmailJS browser SDK (`npm install @emailjs/browser`) and enable the optional integration in `src/App.jsx` if desired.

## Deploy to Vercel

Import the Git repository into Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

No backend or database is required.
