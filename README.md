# Express Checkpoint App

An Express and EJS web application built for a checkpoint assignment. It includes three public pages, a shared navigation bar, a custom working-hours middleware, and a clean pure-CSS layout.

## Overview

This project demonstrates the following:

- Express server setup and route handling
- Reusable EJS templates
- Custom middleware for time-based access control
- Pure CSS styling without external UI frameworks

## Pages

- Home
- Our Services
- Contact us

## Key Features

- Shared navigation bar on every page
- Access allowed only Monday to Friday, from 9:00 to 17:00
- Friendly closed page shown outside working hours
- 404 page for invalid URLs
- Responsive layout with simple, professional styling

## Tech Stack

- Node.js
- Express
- EJS
- CSS

## Project Structure

- `server.js` - Express server, middleware, and route handling
- `views/` - EJS templates and shared partials
- `public/css/styles.css` - main stylesheet

## Getting Started

### Prerequisites

- Node.js installed on your machine

### Installation

```bash
npm install
```

### Run the App

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## Routes

- `/` - Home page
- `/services` - Our Services page
- `/contact` - Contact us page

## How It Works

Requests pass through `workingHoursMiddleware` before the page is rendered. If the request is made outside Monday to Friday, 9:00 to 17:00, the app responds with the closed page instead of the requested route.

## Notes

- Use the navbar to move between the three main pages.
- The app includes a custom 404 page for unknown routes.
