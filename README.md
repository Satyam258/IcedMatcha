# The Artisan Iced Dirty Matcha Latte 🍵☕
live link:https://iced-matcha.vercel.app/

A premium, interactive scrollytelling experience built with Next.js, Framer Motion, and HTML5 Canvas.

![Iced Matcha](https://img.shields.io/badge/Made%20with-Next.js-black?style=for-the-badge&logo=next.js)
![TailwindCSS](https://img.shields.io/badge/Styled%20with-TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Animated%20with-Framer%20Motion-blue?style=for-the-badge&logo=framer)

## ✨ Features

- **Interactive Scrollytelling:** Scroll-activated Canvas rendering, delivering an elegant sequence of fluid animations.
- **High-Performance Canvas:** Frame sequencing synchronized seamlessly with page scroll progress for buttery-smooth 60fps animations.
- **Premium UI/UX:** Designed with a meticulously crafted dark aesthetic, vivid neon-green accents, and large geometric typography using Tailwind CSS.
- **Optimized Asset Delivery:** Python-based preprocessing scripts (`process_frames.py`) used to extract and compress video sequences into lightweight sequential `.jpg` images to optimize performance.

## 🛠 Tech Stack

- **Framework:** Next.js (App Router, Turbopack)
- **Frontend library:** React
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion (for smooth parallaxing & scroll interpolations)
- **Visual Rendering:** HTML5 `<canvas>` API for image sequence playback

## 🚀 Getting Started

First, clone the repository:

```bash
git clone https://github.com/Satyam258/IcedMatcha.git
cd IcedMatcha
```

Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience the build.

## 📁 Project Structure

- `src/components/MatchaCanvas.tsx`: The core scrollytelling component handling the intersection of the HTML5 Canvas rendering and Framer Motion's `useScroll`.
- `src/app/page.tsx`: Contains the modular UI sections (Complex Profile, Ingredients, Reviews, Call To Action).
- `public/sequence/`: Contains the pre-optimized `.jpg` frame sequence mapping visual states to scroll percentages.

## 🤝 Open Source

Feel free to fork this project, submit pull requests, or use it as a boilerplate for your next premium scrollytelling landing page!
