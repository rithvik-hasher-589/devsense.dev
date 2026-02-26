# DevSense Landing Page

Landing site for **DevSense** — developer intelligence in your terminal. Understand any codebase instantly with AI-driven repo insights and architecture exploration.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS 4, Radix UI
- **Language:** TypeScript
- **Components:** shadcn/ui-style components

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command       | Description          |
| ------------- | -------------------- |
| `npm run dev` | Start dev server     |
| `npm run build` | Production build   |
| `npm run start` | Start production   |
| `npm run lint` | Run ESLint          |

## Project Structure

```
app/
  page.tsx           # Home / landing
  get-started/
    page.tsx         # Get started flow
  layout.tsx
components/
  ui/                # Reusable UI components
  theme-provider.tsx
```

## Deploy

Optimized for [Vercel](https://vercel.com). Connect the repo and deploy; analytics are wired via `@vercel/analytics`.

## License

Private — see repository for terms.
