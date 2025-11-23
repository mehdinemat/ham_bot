# 🎥 Real-time Face Recognition Web App

A fast, modern web application built with [Vite.js](https://vitejs.dev/) that streams video from your webcam and recognizes faces in real-time!

Powered by Vite for ultra-fast development, and face recognition using deep learning models via [face-api.js](https://github.com/justadudewhohacks/face-api.js).

## 🚀 Features

- 📸 Access and stream live video from the user's webcam
- 🧠 Detect and recognize faces in real-time
- 🖥️ Lightweight and optimized for performance
- ⚡ Instant hot-reloading during development with Vite
- 🛠️ Easy to extend with your own models or backend
- 📦 Production-ready build with Vite

## 🛠️ Built With

- [Vite](https://vitejs.dev/) — Lightning-fast frontend tooling
- [face-api.js](https://github.com/justadudewhohacks/face-api.js) — Face detection and recognition
- [React](https://react.dev/) / [Vanilla JS] — *(depends on your setup)*
- [TensorFlow.js](https://www.tensorflow.org/js) — *(optional, if extending models)*


## 📦 Installation

Clone the project:

```bash
git clone https://git.d.aiengines.ir/bi/camera2.git

cd camera2

npm install
# or
yarn install
# or
pnpm install

## 💻 Running the Project

npm run dev

##🏗️ Building for Production

npm run build

## 🔧 Runtime Configuration

This project uses a runtime configuration file to set environment-specific variables without requiring a rebuild.

The runtime configuration file is located at:

```plaintext
public/runtime-config.json