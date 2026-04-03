# 🍽️ NudgeBite: Your AI Food Decision Coach

[![Next.js](https://img.shields.io/badge/Framework-Next.js%2015-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Gemini AI](https://img.shields.io/badge/AI-Google%20Gemini-8E75B2?style=flat-square&logo=google-gemini)](https://ai.google.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%204.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

**NudgeBite** is a premium, AI-powered food decision coach designed to help you make healthier eating choices by providing "Smart Swaps" and real-time risk assessments. Built with a sleek glassmorphism UI, it transforms the chore of healthy eating into an interactive, gamified experience.

---

## ✨ Key Features

- **🧠 AI-Powered "Smart Swaps"**: Leveraging Google Gemini AI to suggest realistic, healthier alternatives to your current cravings based on hunger, budget, and time.
- **🛡️ Real-Time Risk Gauge**: Visual indicators (High, Medium, Low risk) that analyze your food choices in the context of your current state.
- **🔥 Streak & Habit Tracking**: A gamified system that rewards consistent healthy choices and tracks your progress over time.
- **🥗 Dietary Intelligence**: Full support for Veg/Non-Veg preferences with a curated database of balanced meal options.
- **💎 Premium Glassmorphism UI**: A stunning dark-themed interface built with Framer Motion for fluid, satisfying interactions.
- **📱 Mobile-First Experience**: Optimized for performance and usability on all devices.

---

## 🛠️ Tech Stack

- **Core**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Intelligence**: [Google Gemini Pro API](https://ai.google.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) & [Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- NPM / Yarn / PNPM
- A Google Gemini API Key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Harshitagarwal113/nudgebite.git
   cd nudgebite
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see NudgeBite in action!

---

## 📂 Project Structure

```text
nudgebite/
├── public/             # Static assets
├── src/
│   ├── app/            # Next.js App Router (Pages & API)
│   │   ├── api/        # Backend logic (Decision processing)
│   ├── components/     # UI Components (NudgeInterface, etc.)
│   ├── lib/            # Utilities & Mock Database
│   └── ...
├── Dockerfile          # Containerization support
└── ...
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request if you have ideas for new features or improvements.

---

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ by [Harshit](https://github.com/Harshitagarwal113)**
