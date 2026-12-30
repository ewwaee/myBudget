# 💰 MyBudget

A personal finance tracking application built with React and TypeScript. MyBudget helps users manage their monthly budget, track expenses by category, and monitor savings.

**Live Demo:** https://mybudget-wheat-kappa.vercel.app

## 🛠 Tech Stack

- React
- TypeScript
- Vite
- CSS Modules
- Feature-Sliced Design (FSD)
- PWA (vite-plugin-pwa)
- LocalStorage

## ✨ Features

- Manage monthly income and spending limits
- Create expense categories and set category budgets
- Add, edit, and delete expenses
- Filter expense history by category
- Track spending and remaining budgets
- Add and edit savings
- Persist data using LocalStorage
- Install the application as a PWA on mobile devices

## 📁 Project Structure

The project follows the Feature-Sliced Design approach:

```text
src/
├── app/
├── pages/
├── widgets/
├── features/
├── entities/
└── shared/
```

## 🚀 Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/ewwaee/myBudget.git
cd myBudget
npm install
npm run dev
```

## 📱 PWA Support

MyBudget uses `vite-plugin-pwa` to generate a Web App Manifest and Service Worker. The application supports installation on compatible devices and caching of application assets.
