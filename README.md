# Pikselogi | Design. Code. Logic.

![Pikselogi Banner](https://placehold.co/1200x630/1a1a1a/ffffff?text=Pikselogi+Preview)

<!-- Ganti link gambar di atas dengan screenshot website asli Anda nanti -->

Pikselogi is a modern, high-performance digital agency website built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion**. It features a sleek dark-mode aesthetic, interactive particle backgrounds, and a responsive bento-grid layout designed to showcase creative portfolios and services.

## 🚀 Features

- **Modern Tech Stack**: Built on the latest Next.js App Router.
- **Responsive Design**: Fully responsive layout that works flawlessly on desktop, tablet, and mobile.
- **Interactive UI**: Smooth animations powered by Framer Motion and custom particle effects.
- **Performance Optimized**: Fast loading times with optimized assets and code splitting.
- **Design System**: Custom typography using _Space Grotesk_ and _JetBrains Mono_.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Deployment**: [Vercel](https://vercel.com/)

## 📦 Getting Started

Follow these steps to run the project locally:

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/StartYourLogic/pikselogi-app.git
    cd pikselogi-app
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

4.  **Open in browser:**
    Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📂 Project Structure

```bash
pikselogi-app/
├── app/                  # App Router pages and layouts
│   ├── about/            # About page
│   ├── globals.css       # Global styles (Tailwind)
│   ├── layout.tsx        # Root layout with fonts & metadata
│   └── page.tsx          # Home page
├── components/           # Reusable React components
│   ├── sections/         # Page-specific sections (Hero, Footer, etc.)
│   ├── ui/               # UI components (Buttons, Cards, etc.)
│   └── Navbar.tsx        # Navigation component
├── public/               # Static assets (images, icons)
└── ...
```

## 🚀 Deployment

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1.  Push your code to a generic Git repository (GitHub, GitLab, BitBucket).
2.  Import the project into Vercel.
3.  Vercel will detect Next.js and deploy automatically.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
