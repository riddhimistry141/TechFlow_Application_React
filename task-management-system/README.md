# Task Management System  

A React + TypeScript + Vite task manager app with authentication, dashboard views, profile editing, and global loading state.

## Project Overview

This app includes:

- User login and registration
- Protected dashboard routes using `react-router-dom`
- Task creation, editing, deletion, and status updates
- Profile viewing and editing with optional profile image upload
- Global loading indicator for async actions
- Local storage helpers for auth token and task title persistence

## Project Initialization

The project was created using Vite with a React + TypeScript template, then configured with Tailwind CSS for utility-first styling.

Initial setup commands used:

```bash
npm create vite@latest . -- --template react-ts
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install react-router-dom react-hook-form axios react-hot-toast react-icons
```

Tailwind CSS and TypeScript were added to support fast UI development, modern React patterns, and strong typing across the app.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- React Hook Form
- Axios
- React Hot Toast
- React Icons

## Folder Structure

- `src/api`: Axios instance and auth request interceptor
- `src/components`: UI components, forms, modals, and layout
- `src/context`: global loading state provider
- `src/pages`: page-level screens for auth and dashboard
- `src/routes`: app routing and protected route setup
- `src/services`: API service wrappers
- `src/types`: TypeScript interfaces
- `src/utils`: local storage helper functions

## Getting Started

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Screenshots

Add your provided images to `public/screenshots` and use these placeholders below:

- `public/screenshots/login.png`
- `public/screenshots/register.png`
- `public/screenshots/dashboard.png`

### Example image section

![Login Screen](public/screenshots/login.png)

![Register Screen](public/screenshots/register.png)

![Dashboard Screen](public/screenshots/dashboard.png)

## Available Scripts

- `npm run dev` — start the development server
- `npm run build` — compile TypeScript and create a production build
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build locally

## Notes

- API base URL is configured in `src/api/axios.ts`.
- Auth tokens are stored in `localStorage` and attached automatically to requests.
- Protected routes are guarded by `ProtectedRoute`.

## Improvements

Potential future enhancements:

- task filtering and search
- automated tests for components and services
- improved validation and error handling
- mobile accessibility improvements
- task sorting and pagination
