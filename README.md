# Fleet Management System

Fleet Management System is a full-stack Angular application for managing drivers, vehicles, users, and delivery orders in a single dashboard experience. The frontend is built with Angular 19 and connects to a separate Express backend for authentication and business data.

## What the app does

- User authentication with login and registration flows
- Dashboard view with summary cards and charts
- Driver management screens
- Vehicle management screens
- Order tracking and related management pages
- Profile management for users

## Tech stack

- Angular 19
- TypeScript
- SCSS
- Angular Material
- Bootstrap and ng-bootstrap
- Chart.js
- JWT-based auth integration with a backend API

## Project structure

- src/app/auth/: authentication routes and components
- src/app/Pages/: main dashboard modules and pages
- src/app/component/: reusable UI components
- src/app/services/: API and shared services
- src/environments/: environment configuration

## Setup

1. Install dependencies
   ```bash
   npm install
   ```

2. Start the development server
   ```bash
   npm start
   ```

3. Open the app in your browser
   ```text
   http://localhost:4200/
   ```

## Backend connection

The frontend expects a running backend API at the URL configured in the environment files. Update the API base URL in:

- src/environments/environment.ts
- src/environments/environment.prod.ts

## Notes

This project is designed as a portfolio-ready MEAN stack demo with a split frontend/backend architecture, live deployment support, and a dashboard-style interface for fleet operations.
