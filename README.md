# monorepo-template-nextjs-expo-nestjs

A production-oriented monorepo template for full-stack TypeScript apps: **Next.js** (web), **Expo** (mobile), and **NestJS** (API), orchestrated with **Turborepo** and **pnpm workspaces**.

Use it as a starting point for products that need a shared backend, a web app, and a native mobile app in one repository.

## Stack

| Layer | Tech |
| --- | --- |
| Monorepo | [Turborepo](https://turbo.build), [pnpm](https://pnpm.io) workspaces |
| Web | [Next.js](https://nextjs.org) 16, React 19, [Tailwind CSS](https://tailwindcss.com) v4 |
| Mobile | [Expo](https://expo.dev) 54, [Expo Router](https://docs.expo.dev/router/introduction/), [NativeWind](https://www.nativewind.dev) v5 |
| API | [NestJS](https://nestjs.com) 11, [GraphQL](https://graphql.org) (Apollo), [Mongoose](https://mongoosejs.com) |
| Shared | TypeScript, Zod, ESLint, Prettier, Husky |

## What's inside

### Apps

| App | Path | Description | Default URL |
| --- | --- | --- | --- |
| `web` | `apps/web` | Next.js App Router app with shared UI and styles | http://localhost:3000 |
| `mobile` | `apps/mobile` | Expo Router app (iOS, Android, web) | Expo dev server |
| `api` | `apps/api` | NestJS GraphQL API with MongoDB | http://localhost:3001 |

GraphQL Playground (development): http://localhost:3001/graphql

### Packages

| Package | Purpose |
| --- | --- |
| `@repo/ui` | Shared React components (used by web) |
| `@repo/styles` | Shared design tokens and Tailwind entry CSS |
| `@repo/graphql` | GraphQL documents and generated types/hooks |
| `@repo/business` | Client-side domain logic (Apollo Client) |
| `@repo/hooks` | Shared React hooks |
| `@repo/validations` | Zod schemas shared across apps |
| `@repo/types` | Shared TypeScript types |
| `@repo/constants` | Shared constants |
| `@repo/utils` | Shared utilities (e.g. `cn` helper) |
| `@repo/eslint-config` | Shared ESLint configs |
| `@repo/typescript-config` | Shared `tsconfig` bases |

## Prerequisites

- **Node.js** `>= 18`
- **pnpm** `9` (see `packageManager` in root `package.json`)
- **MongoDB** running locally or a remote URI for the API
- **Mobile** (optional): [Expo CLI](https://docs.expo.dev/get-started/installation/), Xcode and/or Android Studio for simulators

## Getting started

### 1. Create your repo from this template

On GitHub, click **Use this template** to create a new repository, then clone it:

```sh
git clone https://github.com/<your-org>/<your-repo>.git
cd <your-repo>
```

Or clone this repository directly and rename the remote as needed.

### 2. Install dependencies

```sh
pnpm install
```

### 3. Configure the API

Copy the example env file and adjust values for your environment:

```sh
cp apps/api/.env.example apps/api/.env
```

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development` or `production` |
| `MONGODB_URI` | MongoDB connection string |
| `PORT` | API port (default `3001`) |
| `FRONTEND_URLS` | Comma-separated allowed CORS origins (e.g. `http://localhost:3000`) |

### 4. Generate GraphQL types (when you change operations)

```sh
pnpm codegen
```

### 5. Run development servers

All apps (Turborepo TUI):

```sh
pnpm dev
```

Individual apps:

```sh
pnpm dev:web      # Next.js on :3000
pnpm dev:api      # NestJS on :3001
pnpm dev:mobile   # Expo dev server
```

Mobile platform shortcuts (from `apps/mobile`):

```sh
pnpm --filter mobile ios
pnpm --filter mobile android
pnpm --filter mobile web
```

## Scripts

Root commands (run from the repository root):

| Script | Description |
| --- | --- |
| `pnpm dev` | Start all `dev` tasks via Turborepo |
| `pnpm dev:web` | Start only the web app |
| `pnpm dev:mobile` | Start only the mobile app |
| `pnpm dev:api` | Start only the API |
| `pnpm build` | Build all apps and packages |
| `pnpm lint` | Lint the monorepo |
| `pnpm lint:fix` | Lint with auto-fix |
| `pnpm check-types` | Type-check across the workspace |
| `pnpm format` | Format with Prettier |
| `pnpm codegen` | Run GraphQL codegen in `@repo/graphql` |
| `pnpm clean:node-modules` | Remove all `node_modules` folders |

Pre-commit hooks (Husky) run `pnpm lint` and `pnpm check-types`.

## Project structure

```
.
├── apps/
│   ├── api/          # NestJS + GraphQL + MongoDB
│   ├── mobile/       # Expo + Expo Router + NativeWind
│   └── web/          # Next.js App Router
├── packages/
│   ├── business/
│   ├── constants/
│   ├── eslint-config/
│   ├── graphql/
│   ├── hooks/
│   ├── styles/
│   ├── types/
│   ├── typescript-config/
│   ├── ui/
│   ├── utils/
│   └── validations/
├── scripts/
├── turbo.json
└── pnpm-workspace.yaml
```

## Customizing the template

After forking or using this template:

1. **Rename** the root `name` in `package.json` and update `apps/api/.env` (`MONGODB_URI` database name).
2. **Wire clients to the API** — point web/mobile Apollo (or fetch) clients at `http://localhost:3001/graphql` in development.
3. **Extend GraphQL** — add `.gql` files under `packages/graphql`, run `pnpm codegen`, and consume hooks from `@repo/graphql` / `@repo/business`.
4. **Share UI** — add components to `@repo/ui` and styles to `@repo/styles`; web already consumes both; mobile uses `@repo/styles` today.
5. **Mobile builds** — configure [EAS Build](https://docs.expo.dev/build/introduction/) in `apps/mobile` when you are ready for store builds (`build:ios:*` / `build:android:*` scripts are already scaffolded).

## Turborepo

Tasks are defined in `turbo.json`. Filter a single package:

```sh
pnpm turbo build --filter=web
pnpm turbo dev --filter=api
```

Remote caching with Vercel is optional — see [Turborepo remote caching](https://turbo.build/docs/core-concepts/remote-caching).

## Contributing

Issues and pull requests are welcome. For your own fork, adapt this section to your workflow.

## License

Add a `LICENSE` file before publishing if you want to specify terms (e.g. MIT). Until then, all rights are reserved by the repository owner.
