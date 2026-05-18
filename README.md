# Notification Management Frontend

This repository contains a production-ready notification management frontend built with Next.js App Router, React, TypeScript, and Material UI.

## Features

- Notification dashboard with search, priority filter, and pagination
- Read/unread distinction and detail view routing
- Responsive desktop and mobile-first design
- API integration with bearer token authentication
- Auto-refresh, error handling, skeleton loading, and empty state UI
- Local caching and read-state persistence via browser storage
- Dark/light theme toggle and modern MUI layout

## Folder Structure

- `src/app/` – Next.js App Router pages and providers
- `src/components/` – reusable UI components
- `src/hooks/` – custom hooks for notification logic and debounced search
- `src/services/` – API service layer and fetch helpers
- `src/types/` – TypeScript notification types
- `src/utils/` – helper utilities for formatting and browser storage
- `src/styles/` – Material UI theme configuration
- `src/context/` – theme mode provider

## Setup

1. Copy the environment example:

```bash
cp .env.example .env.local
```

2. Add your bearer token to `.env.local`:

```text
NEXT_PUBLIC_NOTIFICATION_TOKEN=YOUR_TOKEN_HERE
```

3. Install dependencies:

```bash
npm install
```

4. Run the development server:

```bash
npm run dev
```

5. Open the app at:

```text
http://localhost:3000
```

## Notes

- The notification API URL is configurable through `NEXT_PUBLIC_NOTIFICATION_URL`
- Read status is stored in `localStorage` and persists across page reloads
- Session cache is used to reduce repeated fetch requests during navigation

## Architecture

This project follows best practices for a Next.js App Router application:

- Client components manage interactive UI state
- Reusable UI components separate presentation from logic
- Custom hooks encapsulate data fetching, search, and filtering behavior
- The API layer centralizes token handling, retry logic, and error messages
- `Material UI` provides accessibility-friendly components with responsive design
