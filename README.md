# Nux Gajurel — Developer Portfolio

A personal portfolio for **Nawaraj “Nux” Gajurel**, a full-stack developer from Nepal. The site brings together selected projects, writing, photography, work experience, and ways to get in touch.

<p align="center">
  <img src="public/Screenshot%202026-12-30%20154451.png" alt="Portfolio homepage showing Nux's introduction, client work, and featured projects" width="760">
</p>

<p align="center">
  <img src="public/Screenshot%202026-12-30%20154517.png" alt="About page showing Nux's story and work experience" width="760">
</p>

## What’s inside

- **Home** — Introduction, client highlights, featured projects, and recent writing.
- **About** — Background, social links, work experience, and education.
- **Projects** — Project directory and individual project pages.
- **Blog** — Articles with likes, comments, and replies.
- **Photos** — A personal photo gallery.
- **Guestbook** — A community page with sign-in, messages, likes, and replies.
- **Dashboard** — GitHub and daily.dev activity views.
- **Contact** — A contact form delivered through Resend, plus a consultation booking link.
- **Theme switcher** — Light and dark themes.

## Built with

| Technology | Use |
| --- | --- |
| [Next.js 16](https://nextjs.org/) | App Router, server actions, and API routes |
| [React 19](https://react.dev/) | UI components |
| [TypeScript](https://www.typescriptlang.org/) | Typed application code |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [Framer Motion](https://www.framer.com/motion/) | UI animations |
| [Clerk](https://clerk.com/) | Authentication |
| [Firebase](https://firebase.google.com/) | Guestbook and engagement data |
| [Resend](https://resend.com/) | Contact form email delivery |
| [next-themes](https://github.com/pacocoursey/next-themes) | Theme preference |

## Run locally

### Requirements

- Node.js **20.9 or later**
- npm

### Install and start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).


## Useful commands

```bash
npm run dev       # Start the development server
npm run lint      # Run ESLint
npm run build     # Create a production build
npm run start     # Serve the production build
```

## Project layout

```text
app/
  about/              About page
  actions/            Server actions, including contact email
  api/                GitHub, guestbook, and blog API routes
  blogs/              Blog index and article pages
  contact/            Contact form
  dashboard/          Activity dashboard
  guestbook/           Guestbook
  projects/            Project index and detail pages
  photos/              Photo gallery
  uses/                Tools and setup
components/            Shared UI and page sections
data/                  Project and blog content
lib/                   Firebase, admin, and engagement helpers
public/                Images, logos, and static assets
```

## Production build

```bash
npm run build
npm run start
```

## Contact

For project inquiries, use the contact form on the site or email [nuxgajurel46@gmail.com](mailto:nuxgajurel46@gmail.com).
