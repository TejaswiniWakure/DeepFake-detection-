# TruthLens AI

TruthLens AI is an advanced Image Forgery and Deepfake Detection Platform built to analyze uploaded images using AI forensic analysis and generate authenticity reports with confidence scores and heatmaps.

## 🚀 Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, Framer Motion
- **Backend:** Node.js, Express.js, MongoDB
- **AI Engine:** Python, TensorFlow, OpenCV, Flask

## 📂 Project Structure

- `client/`: React frontend (Vite)
- `server/`: Node.js backend API
- `ai_model/`: Python AI detection engine and CNN logic

## 💻 Installation & Setup

Since you might not have Node or Python running globally, here are the steps to spin up each service locally:

### 1. Frontend

```bash
cd client
npm install
npm run dev
```

### 2. Backend

```bash
cd server
npm install
npm run dev
```

### 3. AI Service

```bash
cd ai_model
pip install -r requirements.txt
python predict.py
```

*Note: Ensure MongoDB is running locally or set a `MONGODB_URI` in `server/.env`.*

## 🌟 Features Implemented

- Complete Dark Futuristic Cybersecurity UI
- Landing Page with interactive features
- Authentication Flow (Login / Register pages)
- Protected User Dashboard with Mock Analytics
- AI Deepfake Scanner (Upload, Animation, Mock Result, Heatmap Overlay)
- Express API with JWT Auth and Multer uploads
- Python AI Stubs (Preprocess, Predict API, Grad-CAM mock)
