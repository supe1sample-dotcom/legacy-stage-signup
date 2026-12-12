# Legacy Stage Signup

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://legacy-stage-signup.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9ec844ab-3844-4d57-9331-2cc87a59a8e1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Run these commands from the directory containing package.json with Node.js 22.12+ and npm.

    npm install
    npm run dev

## Verification and static build

    npm run typecheck
    npm run lint
    npm test
    npm run build
    npm run preview

Vite writes the static site to dist/. Event details and fields live in src/config/event.ts. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY before building. The site uses Supabase for registrations and admin sessions. See [security and deployment](SECURITY.md).

The original logo URL in src/assets/legacy-logo.jpg.asset.json needs the corresponding JPEG at that path on the static host. The archive contains only the metadata. The original typography uses Google Fonts.
