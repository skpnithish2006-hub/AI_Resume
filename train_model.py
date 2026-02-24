"""
SmartHire AI - ML Model Training Script
Trains a Logistic Regression model using TF-IDF features from skills data.
"""
import sys
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

import pandas as pd
import pickle
import os
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score

def train_model():
    print("=" * 60)
    print("  SmartHire AI - Model Training")
    print("=" * 60)
    
    # Load training data
    data_path = os.path.join(os.path.dirname(__file__), 'data', 'training_data.csv')
    df = pd.read_csv(data_path)
    
    print(f"\n📊 Dataset loaded: {len(df)} samples")
    print(f"📋 Job Roles: {df['job_role'].unique()}")
    print(f"📋 Distribution:\n{df['job_role'].value_counts()}")
    
    # Features and labels
    X = df['skills']
    y = df['job_role']
    
    # TF-IDF Vectorization
    tfidf = TfidfVectorizer(max_features=500, stop_words='english')
    X_tfidf = tfidf.fit_transform(X)
    
    print(f"\n🔧 TF-IDF Features: {X_tfidf.shape[1]}")
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X_tfidf, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Train Logistic Regression
    model = LogisticRegression(
        max_iter=1000,
        C=1.0,
        solver='lbfgs',
        random_state=42
    )
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"\n✅ Model Accuracy: {accuracy * 100:.2f}%")
    print(f"\n📋 Classification Report:\n")
    print(classification_report(y_test, y_pred))
    
    # Save model and vectorizer
    model_dir = os.path.join(os.path.dirname(__file__), 'models')
    os.makedirs(model_dir, exist_ok=True)
    
    with open(os.path.join(model_dir, 'job_predictor.pkl'), 'wb') as f:
        pickle.dump(model, f)
    
    with open(os.path.join(model_dir, 'tfidf_vectorizer.pkl'), 'wb') as f:
        pickle.dump(tfidf, f)
    
    print(f"\n💾 Model saved to models/job_predictor.pkl")
    print(f"💾 Vectorizer saved to models/tfidf_vectorizer.pkl")
    print("\n" + "=" * 60)
    print("  Training Complete!")
    print("=" * 60)
    
    return model, tfidf

if __name__ == '__main__':
    train_model()
