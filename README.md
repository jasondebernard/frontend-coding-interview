This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

********************************************************************************************

Requirements: 

Setting up jest: https://nextjs.org/docs/app/guides/testing/jest
Node: nvm install node

********************************************************************************************

What I would do in a production environment:

1. Middleware/Proxy for auth (though it's debating on whether that's the best way to use authentication)
2. Improved route guards. Right now there is a simple redirect based on local storage.
3. Actual api and calls reaching it for things like username, authentication, likes, etc.
4. More user control over what pictures you pull. Right now it's a single query.
5. Pagination and more pages of pictures possible.
6. More organized split into pages, components, hooks. Since it was a simple and fast project it's mostly in one spot.
7. Follow most universally accepted folder setup for nextjs unless legacy codebase is different.
8. More unit and e2e tests right now I only have a few simple ones for the photos page.
9. Integrate some sort of CI/CD piplines and automation process via something like Semaphore.
10. Move all local variables/keys to environment file
11. Setup better state base management for the longterm. Like redux or ngrx.
12. More use of callbacks and consideration for reusability.
13. Logout option and redirect when going to login while signed in (currently going to login again logs you out)
14. Types set up seperately as interfaces in their own file (one example being the Photo type I included)
