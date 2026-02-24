# SmartHire AI - AI Resume Screening Platform

> AI-powered resume screening & career guidance platform built for college students preparing for placements.

## 🚀 Features

| Feature | Description |
|---------|-------------|
| **Resume Upload** | PDF upload with automatic text extraction |
| **AI Skill Detection** | NLP-based extraction of 100+ technical skills |
| **ML Job Prediction** | Logistic Regression model predicts best-fit job role |
| **Resume Scoring** | 0-100 score based on skills, experience, education |
| **Interview Prep** | Roadmap, tips, and mock questions |
| **Aptitude Practice** | Quantitative, Logical, Verbal questions |
| **AI Chatbot** | Career advice and resume improvement tips |
| **HR Profiles** | Recruiter profiles from top companies |

## 📁 Folder Structure

```
AI_RESUME/
├── app.py                  # Flask backend (main server)
├── train_model.py          # ML model training script
├── requirements.txt        # Python dependencies
├── data/
│   └── training_data.csv   # Skills-to-job-role dataset (50 samples)
├── models/
│   ├── job_predictor.pkl   # Trained Logistic Regression model
│   └── tfidf_vectorizer.pkl # TF-IDF vectorizer
├── uploads/                # Uploaded resume PDFs
├── static/
│   ├── index.html          # Home page
│   ├── upload.html         # Resume upload page
│   ├── dashboard.html      # Results dashboard
│   ├── interview.html      # Interview preparation
│   ├── aptitude.html       # Aptitude practice
│   ├── chatbot.html        # AI chatbot
│   ├── hr-profiles.html    # HR profiles
│   ├── style.css           # Complete CSS design system
│   └── main.js             # Frontend JavaScript logic
└── docs/
    └── README.md           # This file
```

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Python Flask
- **ML:** Scikit-learn (TF-IDF + Logistic Regression)
- **PDF:** PyPDF2
- **UI:** Dark theme, glassmorphism, responsive design

## ⚡ Quick Start

### 1. Install Dependencies
```bash
cd AI_RESUME
pip install -r requirements.txt
```

### 2. Train the ML Model
```bash
python train_model.py
```

### 3. Run the Server
```bash
python app.py
```

### 4. Open Browser
Navigate to: **http://localhost:5000**

## 🔄 System Architecture

```
┌─────────────┐    PDF Upload    ┌─────────────────┐
│   Browser    │ ──────────────> │   Flask Server   │
│  (Frontend)  │                 │   (app.py)       │
│             │ <────────────── │                   │
│  HTML/CSS/JS │   JSON Response │  ┌─────────────┐ │
└─────────────┘                 │  │ PyPDF2       │ │
                                │  │ (Text Extract)│ │
                                │  └──────┬──────┘ │
                                │         │        │
                                │  ┌──────▼──────┐ │
                                │  │ NLP Engine   │ │
                                │  │ (Skills)     │ │
                                │  └──────┬──────┘ │
                                │         │        │
                                │  ┌──────▼──────┐ │
                                │  │ ML Model     │ │
                                │  │ (TF-IDF +    │ │
                                │  │  LogReg)     │ │
                                │  └──────┬──────┘ │
                                │         │        │
                                │  ┌──────▼──────┐ │
                                │  │ Scoring      │ │
                                │  │ Engine       │ │
                                │  └─────────────┘ │
                                └─────────────────┘
```

## 📊 ML Pipeline

1. **Data:** 50 labeled samples (skills → job role)
2. **Vectorization:** TF-IDF (max 500 features)
3. **Model:** Multinomial Logistic Regression
4. **Output:** Job role + confidence % + all probabilities
5. **Categories:** Data Scientist, Web Developer, Backend Developer, ML Engineer

## 🎯 Target Users

College students preparing for campus placements.

## 📋 Deployment Steps

1. **Local:** `python app.py` (development)
2. **Production:** Use Gunicorn: `gunicorn app:app -b 0.0.0.0:5000`
3. **Cloud:** Deploy on Render, Railway, or AWS EC2
4. **Docker:** Create a Dockerfile for containerized deployment
