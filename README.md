# Frontend Quiz App

Interactive quiz web application built with **React**, **React Router**, and **Vite** as a personal learning project.

- **Live Demo:** https://awesome-frontend-quiz-using-react.vercel.app

## Features
- 4 quiz topics loaded from local JSON (`data/db.json`): HTML, CSS, JavaScript, Accessibility
- Client-side routing with `react-router-dom` (`/`, `/quiz/:title`, error page, and fallback when a topic is not found)
- Light / dark theme toggle
- Question progress bar (`Question X of Y`)
- Answer validation with `react-hot-toast` and immediate correct/incorrect feedback
- Score summary screen with Play Again button

## Tech Stack
- React 18
- React Router DOM 6
- React Hot Toast
- Vite 5
- ESLint

## Run Locally
```bash
npm install
npm run dev
```
