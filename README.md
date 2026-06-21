# PULSE Fitness Prototype

A high-performance, fully responsive, and professional prototype for a premium gym/fitness website. 

Built with React (Vite) + Tailwind CSS + Framer Motion. 
Designed for maximum conversion with a dynamic, engaging single-page user experience.

## Features Included

- **Modern Aesthetic:** Bold, dark theme tailored for the fitness industry.
- **Smooth Animations:** Integrated scroll animations and micro-interactions using Framer Motion.
- **Dynamic Content Architecture:** All copy, pricing, class schedules, trainers, and testimonials are managed from a single source of truth (`src/data/content.js`) — making it trivial to update for the final client.
- **Working UI Components:** 
  - Dynamic Pricing Toggle (Monthly/Yearly)
  - Interactive Schedule Filter
  - Class Details Modal
  - Auto-playing Testimonials Carousel
  - Form validation for the Contact section
  - Sticky navigation with mobile menu

## How to Run Locally

### Requirements
- Node.js (v18+)

### Steps

1. **Install Dependencies**
   Navigate to the project folder and run:
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm run dev
   ```

3. **View the Site**
   Open the Local URL provided in the terminal (usually `http://localhost:5173`) in your browser.

## Project Structure

- `/src/components` - Contains all individual section components (Hero, About, Programs, etc.)
- `/src/data/content.js` - Contains all dynamic copy, images, and configuration data.
- `/src/lib/utils.js` - Helper functions (e.g., Tailwind class merging).
- `src/index.css` - Global styles and custom Tailwind theme overrides.

## Customization

To re-brand this for a specific client:
1. Open `src/data/content.js` and modify the text, prices, schedules, and images.
2. Open `src/index.css` and adjust the `--color-primary` CSS variable to match their brand colors.
3. The layout and components will automatically adapt to the new content.
