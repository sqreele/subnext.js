# MyApp

This project is a Next.js app using NextAuth and Prisma.

## Environment Variables

Create a `.env` file in the project root with at least the following variables:

```
# Prisma / database
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DBNAME?schema=public

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-strong-secret

# API base URL used for Django backend
NEXT_PUBLIC_API_URL=http://localhost:8000
```

When building Docker images, pass `DATABASE_URL` (and other secrets) as build arguments or set them at runtime:

```
docker build \
  --build-arg DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DBNAME?schema=public" \
  --build-arg NEXTAUTH_SECRET="your-strong-secret" \
  -t myapp .
```

Or provide them at runtime:

```
docker run -e DATABASE_URL=... -e NEXTAUTH_SECRET=... -p 3000:3000 myapp
```

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
