# HerSphere AI - Setup Guide

HerSphere AI is an AI-powered personalized self-care assistant designed specifically for women. It covers health, skin care, hair care, mental wellness, nutrition, fitness, and hormonal cycles.

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [VS Code](https://code.visualstudio.com/) (Recommended)

### 2. Installation
Open your terminal in the project root and run:
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory and add your Gemini API Key:
```env
GEMINI_API_KEY=your_google_ai_studio_api_key
```
*Get your key at [aistudio.google.com](https://aistudio.google.com/app/apikey)*

### 4. Firebase Setup (Optional for Local)
This app uses Firebase for Auth and Firestore. To use your own database:
1. Create a project at [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** (Google Provider) and **Cloud Firestore**.
3. Download your config and update `firebase-applet-config.json`.

### 5. Development
Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## 🛠 Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS 4
- **AI**: Google Gemini API (@google/genai)
- **Database/Auth**: Firebase
- **Animation**: Motion (formerly Framer Motion)
- **Icons**: Lucide React

## 📂 Project Structure
- `/src/pages`: Individual feature pages (Skin, Hair, Cycle, etc.)
- `/src/contexts`: Authentication and Global State
- `/src/services`: AI and API integration logic
- `/src/components`: Reusable UI components
- `firestore.rules`: Security configuration for the database

## 🌐 Deployment (Make it a Live App)

### Option 1: Vercel (Recommended)
1. Push your code to a GitHub repository.
2. Connect your GitHub account to [Vercel](https://vercel.com).
3. Import the project.
4. Add your `GEMINI_API_KEY` in the **Environment Variables** settings.
5. Deploy!

### Option 2: Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Initialize: `firebase init hosting` (Select `dist` as the public folder).
3. Build the app: `npm run build`
4. Deploy: `firebase deploy --only hosting`

> [!CAUTION]
> **Security Warning**: Never commit your `.env` file to GitHub. Ensure `.env` is listed in your `.gitignore` to protect your API keys.
