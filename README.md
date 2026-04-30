# Botirbek To’lqinov Portfolio

Premium personal portfolio for Botirbek To’lqinov, a software engineer focused on Python backend development, DevOps, and cyber security / ethical hacking.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customize Content

Most site content is stored in structured TypeScript data:

- `data/profile.ts` for personal info, skills, experience, education, certifications, and languages
- `data/projects.ts` for featured and secondary projects

Update those files first when changing copy, links, skills, or project details.

## Deployment

The project is ready for Vercel:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings.
4. Add `NEXT_PUBLIC_SITE_URL` with your production URL after the first deployment or custom domain setup.
5. Deploy.

Build command:

```bash
npm run build
```
