"""
SmartHire AI - Flask Backend Application
Complete AI Resume Screening System with ML-powered job prediction.
"""
import sys
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

import os
import json
import pickle
import re
import random
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory, render_template
from flask_cors import CORS
from werkzeug.utils import secure_filename

# PDF text extraction
try:
    from PyPDF2 import PdfReader
except ImportError:
    PdfReader = None

import numpy as np

app = Flask(__name__, static_folder='static', static_url_path='/static', template_folder='static')
CORS(app)

# Configuration
UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), 'uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max

# Load ML model and vectorizer
MODEL_DIR = os.path.join(os.path.dirname(__file__), 'models')

model = None
tfidf = None

def load_model():
    global model, tfidf
    try:
        with open(os.path.join(MODEL_DIR, 'job_predictor.pkl'), 'rb') as f:
            model = pickle.load(f)
        with open(os.path.join(MODEL_DIR, 'tfidf_vectorizer.pkl'), 'rb') as f:
            tfidf = pickle.load(f)
        print("✅ ML Model loaded successfully!")
    except FileNotFoundError:
        print("⚠️  Model not found. Run train_model.py first!")
        print("   Command: python train_model.py")

# Known technical skills database
SKILL_DATABASE = {
    'programming': ['python', 'java', 'javascript', 'c++', 'c#', 'ruby', 'go', 'rust', 'php',
                     'typescript', 'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl', 'dart', 'lua'],
    'web': ['html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask',
            'spring boot', 'next.js', 'nuxt.js', 'svelte', 'tailwind', 'bootstrap', 'sass',
            'jquery', 'wordpress', 'graphql', 'rest api', 'fastapi', 'remix', 'astro'],
    'data_science': ['machine learning', 'deep learning', 'data analysis', 'statistics',
                      'pandas', 'numpy', 'matplotlib', 'seaborn', 'tableau', 'power bi',
                      'data visualization', 'data mining', 'big data', 'feature engineering',
                      'automl', 'feature store'],
    'ai_ml': ['tensorflow', 'pytorch', 'keras', 'scikit-learn', 'nlp', 'computer vision',
              'neural networks', 'reinforcement learning', 'bert', 'transformers', 'opencv',
              'text mining', 'ai', 'onnx', 'tensorrt', 'federated learning'],
    'cloud': ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'jenkins', 'terraform',
              'cloudformation', 'serverless', 'lambda', 'ec2', 's3', 'vercel', 'netlify',
              'heroku', 'edge computing'],
    'database': ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'firebase', 'cassandra',
                  'elasticsearch', 'dynamodb', 'sqlite', 'sql server', 'oracle', 'neo4j', 'prisma'],
    'tools': ['git', 'linux', 'nginx', 'apache', 'jira', 'confluence', 'figma', 'postman',
              'vs code', 'intellij', 'vim', 'bash', 'powershell', 'deno'],
    'data_engineering': ['hadoop', 'spark', 'kafka', 'airflow', 'data pipeline', 'etl',
                          'data lake', 'data warehouse', 'mlops', 'kubeflow', 'mlflow',
                          'aws sagemaker', 'celery', 'rabbitmq'],
    'other': ['agile', 'scrum', 'microservices', 'rest', 'api', 'grpc', 'excel',
              'communication', 'problem solving', 'teamwork', 'leadership']
}

def extract_text_from_pdf(file_path):
    """Extract text from a PDF file."""
    if PdfReader is None:
        return "PyPDF2 not installed. Please install it: pip install PyPDF2"
    
    try:
        reader = PdfReader(file_path)
        text = ""
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
        return text.strip()
    except Exception as e:
        return f"Error extracting text: {str(e)}"

def extract_name(text):
    """Try to extract candidate name from resume text."""
    lines = text.strip().split('\n')
    for line in lines[:5]:
        line = line.strip()
        if line and len(line) > 2 and len(line) < 50:
            # Check if line looks like a name (mostly alphabetic)
            clean = re.sub(r'[^a-zA-Z\s]', '', line).strip()
            if clean and len(clean.split()) >= 2 and len(clean.split()) <= 4:
                if not any(keyword in clean.lower() for keyword in 
                          ['resume', 'curriculum', 'vitae', 'objective', 'summary', 'education',
                           'experience', 'skills', 'contact', 'phone', 'email', 'address']):
                    return clean.title()
    return "Candidate"

def extract_email(text):
    """Extract email from text."""
    email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    matches = re.findall(email_pattern, text)
    return matches[0] if matches else None

def extract_phone(text):
    """Extract phone number from text."""
    phone_pattern = r'[\+]?[0-9]{1,3}[-.\s]?[\(]?[0-9]{1,4}[\)]?[-.\s]?[0-9]{3,4}[-.\s]?[0-9]{3,4}'
    matches = re.findall(phone_pattern, text)
    return matches[0] if matches else None

def extract_skills(text):
    """Extract technical skills from resume text using NLP-based matching."""
    text_lower = text.lower()
    found_skills = {}
    
    for category, skills in SKILL_DATABASE.items():
        category_skills = []
        for skill in skills:
            # Use word boundary matching for short skills
            if len(skill) <= 3:
                pattern = r'\b' + re.escape(skill) + r'\b'
                if re.search(pattern, text_lower):
                    category_skills.append(skill.upper() if len(skill) <= 3 else skill.title())
            else:
                if skill in text_lower:
                    category_skills.append(skill.title())
        
        if category_skills:
            found_skills[category] = category_skills
    
    return found_skills

def calculate_resume_score(skills_dict, text):
    """Calculate a resume score based on various factors."""
    score = 0
    
    # Skills diversity (max 35 points)
    total_skills = sum(len(v) for v in skills_dict.values())
    skill_categories = len(skills_dict)
    score += min(total_skills * 2.5, 35)
    
    # Category diversity (max 15 points)
    score += min(skill_categories * 3, 15)
    
    # Content length (max 10 points) - indicates detail
    word_count = len(text.split())
    if word_count > 500:
        score += 10
    elif word_count > 300:
        score += 7
    elif word_count > 150:
        score += 5
    else:
        score += 2
    
    # Education keywords (max 10 points)
    edu_keywords = ['bachelor', 'master', 'phd', 'degree', 'university', 'college',
                    'b.tech', 'm.tech', 'b.e', 'm.e', 'bsc', 'msc', 'mba', 'certification']
    edu_count = sum(1 for kw in edu_keywords if kw in text.lower())
    score += min(edu_count * 2.5, 10)
    
    # Experience keywords (max 15 points)
    exp_keywords = ['experience', 'project', 'developed', 'implemented', 'designed',
                    'managed', 'led', 'created', 'built', 'deployed', 'optimized',
                    'intern', 'worked', 'contributed', 'achieved']
    exp_count = sum(1 for kw in exp_keywords if kw in text.lower())
    score += min(exp_count * 2, 15)
    
    # Contact info (max 5 points)
    if extract_email(text):
        score += 2.5
    if extract_phone(text):
        score += 2.5
    
    # Professional keywords (max 10 points)
    prof_keywords = ['github', 'linkedin', 'portfolio', 'publication', 'award',
                     'volunteer', 'hackathon', 'open source', 'conference', 'certificate']
    prof_count = sum(1 for kw in prof_keywords if kw in text.lower())
    score += min(prof_count * 2, 10)
    
    return min(round(score), 100)

def predict_job_role(skills_text):
    """Predict job role using the trained ML model."""
    if model is None or tfidf is None:
        return None, None
    
    try:
        skills_tfidf = tfidf.transform([skills_text])
        prediction = model.predict(skills_tfidf)[0]
        probabilities = model.predict_proba(skills_tfidf)[0]
        confidence = max(probabilities) * 100
        
        # Get all probabilities
        classes = model.classes_
        all_probs = {cls: round(prob * 100, 2) for cls, prob in zip(classes, probabilities)}
        
        return prediction, confidence, all_probs
    except Exception as e:
        print(f"Prediction error: {e}")
        return None, None, None

def get_career_recommendations(job_role, skills_dict):
    """Generate career recommendations based on predicted role and skills."""
    recommendations = {
        'Data Scientist': {
            'skills_to_learn': ['Advanced Statistics', 'A/B Testing', 'Causal Inference', 
                               'MLOps', 'Cloud Deployment', 'Business Intelligence'],
            'certifications': ['Google Data Analytics', 'IBM Data Science', 
                              'AWS Machine Learning Specialty', 'TensorFlow Developer Certificate'],
            'career_path': 'Junior Data Analyst → Data Scientist → Senior Data Scientist → Lead/Principal DS → Chief Data Officer',
            'salary_range': '₹6L - ₹25L (India) | $80K - $160K (US)',
            'top_companies': ['Google', 'Meta', 'Amazon', 'Microsoft', 'Netflix', 'Flipkart', 'Swiggy']
        },
        'Web Developer': {
            'skills_to_learn': ['System Design', 'WebSockets', 'Progressive Web Apps',
                               'Web Security', 'Performance Optimization', 'Accessibility'],
            'certifications': ['Meta Front-End Developer', 'AWS Cloud Practitioner',
                              'Google UX Design', 'MongoDB Developer'],
            'career_path': 'Junior Developer → Full Stack Developer → Senior Developer → Tech Lead → Engineering Manager',
            'salary_range': '₹4L - ₹20L (India) | $70K - $150K (US)',
            'top_companies': ['Google', 'Shopify', 'Stripe', 'Vercel', 'Atlassian', 'Razorpay', 'Zerodha']
        },
        'Backend Developer': {
            'skills_to_learn': ['System Design', 'Distributed Systems', 'Message Queues',
                               'Caching Strategies', 'Database Optimization', 'Security'],
            'certifications': ['AWS Solutions Architect', 'Google Cloud Engineer',
                              'Docker Certified Associate', 'Kubernetes Administrator'],
            'career_path': 'Junior Backend Dev → Backend Developer → Senior Backend Dev → Staff Engineer → VP Engineering',
            'salary_range': '₹5L - ₹22L (India) | $80K - $170K (US)',
            'top_companies': ['Amazon', 'Google', 'Uber', 'Stripe', 'PayPal', 'PhonePe', 'Cred']
        },
        'ML Engineer': {
            'skills_to_learn': ['MLOps Advanced', 'Model Optimization', 'Edge Deployment',
                               'Distributed Training', 'A/B Testing for ML', 'Feature Stores'],
            'certifications': ['Google ML Engineer', 'AWS ML Specialty',
                              'TensorFlow Developer', 'MLOps Specialization'],
            'career_path': 'ML Intern → ML Engineer → Senior ML Engineer → Staff ML Engineer → Head of ML/AI',
            'salary_range': '₹8L - ₹30L (India) | $100K - $200K (US)',
            'top_companies': ['DeepMind', 'OpenAI', 'Google Brain', 'Meta AI', 'NVIDIA', 'Tesla AI']
        }
    }
    
    return recommendations.get(job_role, recommendations['Web Developer'])


# ─── CHATBOT RESPONSES ────────────────────────────────────────────
CHATBOT_RESPONSES = {
    'resume': [
        "📝 **Resume Tips:**\n\n1. Keep it concise (1-2 pages)\n2. Use action verbs (Developed, Implemented, Designed)\n3. Quantify achievements (Improved performance by 40%)\n4. Tailor it for each job application\n5. Include relevant projects and certifications\n6. Use clean, professional formatting\n7. Add a strong summary/objective section",
        "💡 Your resume should tell a story of growth. Start with your strongest section. For freshers, lead with projects and skills. For experienced professionals, lead with work experience."
    ],
    'interview': [
        "🎯 **Interview Preparation Guide:**\n\n1. **Research** the company thoroughly\n2. **Practice** STAR method for behavioral questions\n3. **Prepare** 2-3 stories about your achievements\n4. **Review** common technical questions for your role\n5. **Mock interviews** - practice with friends or online platforms\n6. **Body language** - maintain eye contact, sit straight\n7. **Questions** - always have 3-5 questions ready for the interviewer",
        "🔥 **Top Interview Tips:**\n- Arrive 10 minutes early\n- Bring extra copies of your resume\n- Be specific with examples\n- Show enthusiasm and curiosity\n- Follow up with a thank-you email within 24 hours"
    ],
    'career': [
        "🚀 **Career Guidance:**\n\n1. **Identify** your strengths and interests\n2. **Build** a strong portfolio/GitHub profile\n3. **Network** - attend meetups, conferences, hackathons\n4. **Learn** continuously - take online courses\n5. **Contribute** to open-source projects\n6. **Get certified** in your area of expertise\n7. **Seek mentorship** from industry professionals",
    ],
    'skills': [
        "🛠️ **Most In-Demand Skills 2025:**\n\n**Tech:** AI/ML, Cloud Computing, Cybersecurity, Data Engineering\n**Web:** React, Next.js, TypeScript, Node.js\n**Data:** Python, SQL, Tableau, Spark\n**Soft Skills:** Communication, Problem-Solving, Teamwork, Adaptability\n\nFocus on building T-shaped skills - deep in one area, broad knowledge across others."
    ],
    'salary': [
        "💰 **Salary Negotiation Tips:**\n\n1. Research market rates on Glassdoor, Levels.fyi\n2. Know your worth based on skills + experience\n3. Never share your current salary first\n4. Negotiate the total package, not just base\n5. Be confident but professional\n6. Have a BATNA (Best Alternative)\n7. Get the offer in writing"
    ],
    'default': [
        "I'm your SmartHire AI assistant! 🤖 I can help you with:\n\n• **Resume improvement** tips\n• **Interview preparation** strategies\n• **Career guidance** and roadmaps\n• **Skill recommendations** for your target role\n• **Salary negotiation** advice\n\nJust ask me anything about your career! 😊",
        "Happy to help! Try asking me about:\n- How to improve my resume?\n- Interview tips for software roles\n- Career path for data science\n- What skills should I learn?\n- Salary expectations for developers"
    ]
}

def get_chatbot_response(message):
    """Simple chatbot response based on keyword matching."""
    message_lower = message.lower()
    
    if any(word in message_lower for word in ['resume', 'cv', 'format', 'template']):
        return random.choice(CHATBOT_RESPONSES['resume'])
    elif any(word in message_lower for word in ['interview', 'hr', 'question', 'prepare', 'crack']):
        return random.choice(CHATBOT_RESPONSES['interview'])
    elif any(word in message_lower for word in ['career', 'path', 'roadmap', 'future', 'grow']):
        return random.choice(CHATBOT_RESPONSES['career'])
    elif any(word in message_lower for word in ['skill', 'learn', 'technology', 'demand', 'trending']):
        return random.choice(CHATBOT_RESPONSES['skills'])
    elif any(word in message_lower for word in ['salary', 'pay', 'package', 'ctc', 'negotiate']):
        return random.choice(CHATBOT_RESPONSES['salary'])
    else:
        return random.choice(CHATBOT_RESPONSES['default'])


# ═══════════════════════════════════════════════════════════════════
#  API ROUTES
# ═══════════════════════════════════════════════════════════════════

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/<path:path>')
def serve_pages(path):
    # Try serving from templates first (for .html pages)
    if path.endswith('.html'):
        try:
            return render_template(path)
        except Exception:
            pass
    # Fall back to static files
    return send_from_directory(app.static_folder, path)

@app.route('/api/upload', methods=['POST'])
def upload_resume():
    """Handle resume upload and analysis."""
    if 'resume' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['resume']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    if not file.filename.lower().endswith('.pdf'):
        return jsonify({'error': 'Only PDF files are accepted'}), 400
    
    try:
        # Save file
        filename = secure_filename(file.filename)
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        saved_filename = f"{timestamp}_{filename}"
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], saved_filename)
        file.save(file_path)
        
        # Extract text
        extracted_text = extract_text_from_pdf(file_path)
        
        if not extracted_text or extracted_text.startswith("Error"):
            return jsonify({'error': 'Could not extract text from PDF. Please ensure the PDF contains readable text.'}), 400
        
        # Extract information
        candidate_name = extract_name(extracted_text)
        email = extract_email(extracted_text)
        phone = extract_phone(extracted_text)
        skills_dict = extract_skills(extracted_text)
        
        # Flatten skills for ML prediction
        all_skills = []
        for category_skills in skills_dict.values():
            all_skills.extend(category_skills)
        skills_text = ", ".join(all_skills)
        
        # ML Prediction
        predicted_role = None
        confidence = None
        all_probs = None
        
        if all_skills:
            result = predict_job_role(skills_text)
            if result[0]:
                predicted_role, confidence, all_probs = result
        
        # Calculate resume score
        resume_score = calculate_resume_score(skills_dict, extracted_text)
        
        # Get career recommendations
        recommendations = None
        if predicted_role:
            recommendations = get_career_recommendations(predicted_role, skills_dict)
        
        # Build response
        response = {
            'success': True,
            'candidate': {
                'name': candidate_name,
                'email': email,
                'phone': phone
            },
            'extracted_text': extracted_text[:3000],  # Limit text length
            'skills': skills_dict,
            'all_skills': all_skills,
            'total_skills_count': len(all_skills),
            'prediction': {
                'job_role': predicted_role or 'Unable to predict (upload a more detailed resume)',
                'confidence': round(confidence, 2) if confidence else 0,
                'all_probabilities': all_probs or {}
            },
            'resume_score': resume_score,
            'recommendations': recommendations,
            'timestamp': datetime.now().isoformat()
        }
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500

@app.route('/api/chatbot', methods=['POST'])
def chatbot():
    """Handle chatbot messages."""
    data = request.get_json()
    if not data or 'message' not in data:
        return jsonify({'error': 'No message provided'}), 400
    
    response = get_chatbot_response(data['message'])
    return jsonify({
        'response': response,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/aptitude', methods=['GET'])
def get_aptitude_questions():
    """Return aptitude practice questions."""
    category = request.args.get('category', 'quantitative')
    
    questions = {
        'quantitative': [
            {
                'id': 1, 'question': 'If a train travels 360 km in 4 hours, what is its speed in m/s?',
                'options': ['20 m/s', '25 m/s', '30 m/s', '35 m/s'],
                'answer': 1, 'explanation': 'Speed = 360/4 = 90 km/h = 90 × (5/18) = 25 m/s'
            },
            {
                'id': 2, 'question': 'A can complete a work in 12 days, B in 15 days. Working together, how many days will they take?',
                'options': ['5 days', '6 days', '6.67 days', '7 days'],
                'answer': 2, 'explanation': 'Combined rate = 1/12 + 1/15 = 9/60 = 3/20. Time = 20/3 ≈ 6.67 days'
            },
            {
                'id': 3, 'question': 'What is the compound interest on ₹10,000 at 10% for 2 years?',
                'options': ['₹2,000', '₹2,100', '₹2,200', '₹2,500'],
                'answer': 1, 'explanation': 'CI = P(1+r/100)^n - P = 10000(1.1)² - 10000 = 12100 - 10000 = ₹2,100'
            },
            {
                'id': 4, 'question': 'The ratio of ages of A and B is 4:3. After 6 years, the ratio becomes 5:4. What is A\'s present age?',
                'options': ['20', '24', '28', '32'],
                'answer': 1, 'explanation': 'Let ages be 4x and 3x. (4x+6)/(3x+6) = 5/4. Solving: 16x+24 = 15x+30, x=6. A\'s age = 24'
            },
            {
                'id': 5, 'question': 'A boat can travel 20 km upstream in 4 hours and 20 km downstream in 2 hours. Find the speed of the stream.',
                'options': ['2 km/h', '2.5 km/h', '3 km/h', '3.5 km/h'],
                'answer': 1, 'explanation': 'Upstream speed = 5 km/h, Downstream speed = 10 km/h. Stream speed = (10-5)/2 = 2.5 km/h'
            },
            {
                'id': 6, 'question': 'If 15% of x is 45, what is 25% of x?',
                'options': ['60', '65', '70', '75'],
                'answer': 3, 'explanation': '15% of x = 45, so x = 300. 25% of 300 = 75'
            },
            {
                'id': 7, 'question': 'A shopkeeper sells an article for ₹1,200 at a profit of 20%. What was the cost price?',
                'options': ['₹900', '₹960', '₹1,000', '₹1,050'],
                'answer': 2, 'explanation': 'CP = SP / (1 + profit%) = 1200 / 1.20 = ₹1,000'
            },
            {
                'id': 8, 'question': 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
                'options': ['40', '42', '44', '46'],
                'answer': 1, 'explanation': 'Differences: 4, 6, 8, 10, 12. Next number = 30 + 12 = 42'
            }
        ],
        'logical': [
            {
                'id': 1, 'question': 'All roses are flowers. Some flowers are red. Which conclusion is valid?',
                'options': ['All roses are red', 'Some roses are red', 'No roses are red', 'None of the above'],
                'answer': 3, 'explanation': 'We cannot definitively conclude anything about roses being red from the given statements.'
            },
            {
                'id': 2, 'question': 'If COMPUTER is coded as DQPRXUFS, how is NETWORK coded?',
                'options': ['OFUXPSL', 'OFUXPSK', 'OFUWPSL', 'OFUXOSL'],
                'answer': 0, 'explanation': 'Each letter is shifted by +1. N→O, E→F, T→U, W→X, O→P, R→S, K→L'
            },
            {
                'id': 3, 'question': 'A is the father of B. C is the daughter of B. D is the brother of B. What is D to C?',
                'options': ['Father', 'Uncle', 'Brother', 'Grandfather'],
                'answer': 1, 'explanation': 'D is B\'s brother. C is B\'s daughter. So D is C\'s uncle.'
            },
            {
                'id': 4, 'question': 'Find the odd one out: 2, 5, 10, 17, 28, 37',
                'options': ['2', '10', '28', '37'],
                'answer': 2, 'explanation': 'Pattern: n² + 1 → 1+1=2, 4+1=5, 9+1=10, 16+1=17, 25+1=26 (not 28), 36+1=37. So 28 is odd.'
            },
            {
                'id': 5, 'question': 'If Monday falls on the 1st of a month, what day falls on the 23rd?',
                'options': ['Monday', 'Tuesday', '  Wednesday', 'Thursday'],
                'answer': 1, 'explanation': '23-1 = 22 days. 22/7 = 3 weeks + 1 day. So 23rd = Monday + 1 = Tuesday'
            },
            {
                'id': 6, 'question': 'Statement: Some dogs are cats. All cats are animals. Conclusion: Some dogs are animals.',
                'options': ['Definitely True', 'Probably True', 'Definitely False', 'Cannot be determined'],
                'answer': 0, 'explanation': 'Since some dogs are cats and all cats are animals, those dogs that are cats must be animals.'
            }
        ],
        'verbal': [
            {
                'id': 1, 'question': 'Choose the synonym of "EPHEMERAL":',
                'options': ['Permanent', 'Transient', 'Eternal', 'Durable'],
                'answer': 1, 'explanation': 'Ephemeral means lasting for a very short time, i.e., transient.'
            },
            {
                'id': 2, 'question': 'Choose the antonym of "VERBOSE":',
                'options': ['Wordy', 'Concise', 'Lengthy', 'Detailed'],
                'answer': 1, 'explanation': 'Verbose means using more words than needed. Its antonym is concise.'
            },
            {
                'id': 3, 'question': 'Fill in the blank: Despite the heavy rain, the event _____ as planned.',
                'options': ['proceeded', 'preceded', 'receded', 'exceeded'],
                'answer': 0, 'explanation': 'Proceeded means continued or carried on.'
            },
            {
                'id': 4, 'question': 'Identify the correctly spelled word:',
                'options': ['Accomodate', 'Accommodate', 'Acomodate', 'Acommodate'],
                'answer': 1, 'explanation': 'The correct spelling is "Accommodate" with double c and double m.'
            },
            {
                'id': 5, 'question': 'Choose the word most similar in meaning to "UBIQUITOUS":',
                'options': ['Rare', 'Unique', 'Omnipresent', 'Obscure'],
                'answer': 2, 'explanation': 'Ubiquitous means present, appearing, or found everywhere – similar to omnipresent.'
            },
            {
                'id': 6, 'question': '"She let the cat out of the bag." This idiom means:',
                'options': ['Released a cat', 'Revealed a secret', 'Made a mistake', 'Started a fight'],
                'answer': 1, 'explanation': 'This idiom means to reveal a secret accidentally or prematurely.'
            }
        ]
    }
    
    return jsonify({
        'category': category,
        'questions': questions.get(category, questions['quantitative']),
        'total': len(questions.get(category, questions['quantitative']))
    })

@app.route('/api/hr-profiles', methods=['GET'])
def get_hr_profiles():
    """Return HR profiles for networking."""
    profiles = [
        {
            'name': 'Priya Sharma',
            'company': 'Google',
            'role': 'Senior Technical Recruiter',
            'linkedin': 'https://linkedin.com/in/',
            'image': 'https://ui-avatars.com/api/?name=Priya+Sharma&size=150&background=4285F4&color=fff&bold=true',
            'tips': 'Focus on data structures and system design for Google interviews.'
        },
        {
            'name': 'Rahul Verma',
            'company': 'Microsoft',
            'role': 'Campus Recruitment Lead',
            'linkedin': 'https://linkedin.com/in/',
            'image': 'https://ui-avatars.com/api/?name=Rahul+Verma&size=150&background=00A4EF&color=fff&bold=true',
            'tips': 'Microsoft looks for growth mindset and problem-solving ability.'
        },
        {
            'name': 'Ananya Patel',
            'company': 'Amazon',
            'role': 'University Recruiter',
            'linkedin': 'https://linkedin.com/in/',
            'image': 'https://ui-avatars.com/api/?name=Ananya+Patel&size=150&background=FF9900&color=fff&bold=true',
            'tips': 'Amazon values Leadership Principles. Prepare STAR format answers.'
        },
        {
            'name': 'Vikram Singh',
            'company': 'Meta',
            'role': 'Technical Recruiter',
            'linkedin': 'https://linkedin.com/in/',
            'image': 'https://ui-avatars.com/api/?name=Vikram+Singh&size=150&background=1877F2&color=fff&bold=true',
            'tips': 'Meta focuses on coding efficiency and scalable system design.'
        },
        {
            'name': 'Sneha Reddy',
            'company': 'Flipkart',
            'role': 'HR Manager - Campus',
            'linkedin': 'https://linkedin.com/in/',
            'image': 'https://ui-avatars.com/api/?name=Sneha+Reddy&size=150&background=F7D240&color=2874A6&bold=true',
            'tips': 'Flipkart looks for strong DSA skills and e-commerce system knowledge.'
        },
        {
            'name': 'Arjun Nair',
            'company': 'TCS',
            'role': 'Head of Talent Acquisition',
            'linkedin': 'https://linkedin.com/in/',
            'image': 'https://ui-avatars.com/api/?name=Arjun+Nair&size=150&background=0056A2&color=fff&bold=true',
            'tips': 'TCS conducts NQT test. Practice aptitude, coding, and email writing.'
        },
        {
            'name': 'Kavya Iyer',
            'company': 'Infosys',
            'role': 'Campus Connect Manager',
            'linkedin': 'https://linkedin.com/in/',
            'image': 'https://ui-avatars.com/api/?name=Kavya+Iyer&size=150&background=007CC3&color=fff&bold=true',
            'tips': 'Infosys InfyTQ platform is key. Focus on Java, Python, DBMS.'
        },
        {
            'name': 'Deepak Kumar',
            'company': 'Wipro',
            'role': 'Recruitment Specialist',
            'linkedin': 'https://linkedin.com/in/',
            'image': 'https://ui-avatars.com/api/?name=Deepak+Kumar&size=150&background=4B2D87&color=fff&bold=true',
            'tips': 'Wipro NLTH focuses on aptitude, coding, and written communication.'
        }
    ]
    
    return jsonify({'profiles': profiles})

@app.route('/api/interview-tips', methods=['GET'])
def get_interview_tips():
    """Return interview preparation tips and roadmap."""
    tips = {
        'roadmap': [
            {'step': 1, 'title': 'Resume Building', 'duration': '1-2 weeks',
             'description': 'Create ATS-friendly resume with quantified achievements. Use action verbs and keep it under 2 pages.'},
            {'step': 2, 'title': 'Core CS Fundamentals', 'duration': '4-6 weeks',
             'description': 'Review Data Structures, Algorithms, OOP concepts, DBMS, OS, and Computer Networks.'},
            {'step': 3, 'title': 'Coding Practice', 'duration': '8-12 weeks',
             'description': 'Solve 200+ problems on LeetCode/HackerRank. Focus on Arrays, Strings, Trees, Graphs, and DP.'},
            {'step': 4, 'title': 'System Design', 'duration': '3-4 weeks',
             'description': 'Learn system design basics: load balancing, caching, database sharding, microservices.'},
            {'step': 5, 'title': 'Behavioral Preparation', 'duration': '1-2 weeks',
             'description': 'Prepare STAR format answers. Practice common HR questions. Research company values.'},
            {'step': 6, 'title': 'Mock Interviews', 'duration': '2-3 weeks',
             'description': 'Practice with peers, use Pramp/Interviewing.io. Record and review your performance.'}
        ],
        'technical_tips': [
            'Always think aloud during coding interviews',
            'Clarify requirements before starting to code',
            'Start with brute force, then optimize',
            'Test your solution with edge cases',
            'Know time/space complexity of your approach',
            'Practice writing clean, readable code',
            'Learn to use whiteboard effectively',
            'Review your projects thoroughly - expect deep dives'
        ],
        'hr_tips': [
            'Research the company\'s mission, values, and recent news',
            'Prepare your "Tell me about yourself" in 2 minutes',
            'Use STAR method: Situation, Task, Action, Result',
            'Have 3-5 thoughtful questions for the interviewer',
            'Be honest about what you don\'t know',
            'Show enthusiasm and cultural fit',
            'Follow up with a thank-you email within 24 hours',
            'Negotiate salary only after receiving an offer'
        ],
        'mock_questions': {
            'technical': [
                'What is the difference between a stack and a queue?',
                'Explain the concept of polymorphism with an example.',
                'How does a hash map work internally?',
                'What is the difference between SQL and NoSQL databases?',
                'Explain REST API and its HTTP methods.',
                'What is the difference between process and thread?',
                'Explain the concept of normalization in DBMS.',
                'What are design patterns? Name a few with use cases.'
            ],
            'hr': [
                'Tell me about yourself.',
                'Why do you want to work at our company?',
                'What is your greatest strength and weakness?',
                'Where do you see yourself in 5 years?',
                'Describe a challenging situation and how you handled it.',
                'Why should we hire you?',
                'Tell me about a team project you worked on.',
                'How do you handle pressure and tight deadlines?'
            ],
            'coding': [
                'Reverse a linked list',
                'Find the maximum subarray sum (Kadane\'s Algorithm)',
                'Check if a string is a palindrome',
                'Implement binary search',
                'Find the first non-repeating character in a string',
                'Merge two sorted arrays',
                'Find if a binary tree is balanced',
                'Implement LRU Cache'
            ]
        }
    }
    
    return jsonify(tips)


# ═══════════════════════════════════════════════════════════════════
#  Main entry point
# ═══════════════════════════════════════════════════════════════════

# Load model on import (needed for Vercel serverless)
load_model()

if __name__ == '__main__':
    print("\n" + "=" * 60)
    print("  🚀 SmartHire AI Server Starting...")
    print("  📍 http://localhost:5000")
    print("=" * 60 + "\n")
    app.run(debug=True, port=5000)
