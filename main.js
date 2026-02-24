/* ═══════════════════════════════════════════════════════════════════
   SmartHire AI - Fully Static JavaScript (No Backend Required)
   Works on GitHub Pages, Vercel, and any static hosting.
   All AI/ML logic is implemented client-side in JavaScript.
   ═══════════════════════════════════════════════════════════════════ */

// ─── SKILL DATABASE ───────────────────────────────────────────────
const SKILL_DATABASE = {
    programming: ['python', 'java', 'javascript', 'c++', 'c#', 'ruby', 'go', 'rust', 'php',
        'typescript', 'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl', 'dart', 'lua'],
    web: ['html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask',
        'spring boot', 'next.js', 'nuxt.js', 'svelte', 'tailwind', 'bootstrap', 'sass',
        'jquery', 'wordpress', 'graphql', 'rest api', 'fastapi', 'remix', 'astro'],
    data_science: ['machine learning', 'deep learning', 'data analysis', 'statistics',
        'pandas', 'numpy', 'matplotlib', 'seaborn', 'tableau', 'power bi',
        'data visualization', 'data mining', 'big data', 'feature engineering',
        'automl', 'feature store'],
    ai_ml: ['tensorflow', 'pytorch', 'keras', 'scikit-learn', 'nlp', 'computer vision',
        'neural networks', 'reinforcement learning', 'bert', 'transformers', 'opencv',
        'text mining', 'ai', 'onnx', 'tensorrt', 'federated learning'],
    cloud: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'jenkins', 'terraform',
        'cloudformation', 'serverless', 'lambda', 'ec2', 's3', 'vercel', 'netlify',
        'heroku', 'edge computing'],
    database: ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'firebase', 'cassandra',
        'elasticsearch', 'dynamodb', 'sqlite', 'sql server', 'oracle', 'neo4j', 'prisma'],
    tools: ['git', 'linux', 'nginx', 'apache', 'jira', 'confluence', 'figma', 'postman',
        'vs code', 'intellij', 'vim', 'bash', 'powershell', 'deno'],
    data_engineering: ['hadoop', 'spark', 'kafka', 'airflow', 'data pipeline', 'etl',
        'data lake', 'data warehouse', 'mlops', 'kubeflow', 'mlflow',
        'aws sagemaker', 'celery', 'rabbitmq'],
    other: ['agile', 'scrum', 'microservices', 'rest', 'api', 'grpc', 'excel',
        'communication', 'problem solving', 'teamwork', 'leadership']
};

// ─── TRAINING DATA (for client-side ML prediction) ───────────────
const TRAINING_DATA = [
    { skills: 'python, machine learning, deep learning, tensorflow, keras, nlp, data analysis, statistics, pandas, numpy', role: 'Data Scientist' },
    { skills: 'python, r, statistics, machine learning, sql, tableau, data visualization, pandas, numpy, scikit-learn', role: 'Data Scientist' },
    { skills: 'python, deep learning, neural networks, tensorflow, pytorch, computer vision, nlp, mathematics', role: 'Data Scientist' },
    { skills: 'python, statistics, data mining, machine learning, r, sas, big data, hadoop, spark', role: 'Data Scientist' },
    { skills: 'python, machine learning, ai, data analysis, sql, mongodb, statistics, matplotlib', role: 'Data Scientist' },
    { skills: 'python, data analysis, machine learning, statistics, r, tableau, power bi, excel', role: 'Data Scientist' },
    { skills: 'python, nlp, deep learning, tensorflow, keras, bert, transformers, text mining', role: 'Data Scientist' },
    { skills: 'python, machine learning, statistics, sql, data visualization, seaborn, matplotlib, pandas', role: 'Data Scientist' },
    { skills: 'python, r, machine learning, deep learning, statistics, big data, spark, data pipeline', role: 'Data Scientist' },
    { skills: 'python, machine learning, ai, computer vision, opencv, tensorflow, deep learning', role: 'Data Scientist' },
    { skills: 'python, machine learning, sql, data analysis, statistics, pandas, excel, tableau', role: 'Data Scientist' },
    { skills: 'python, r, julia, machine learning, statistics, sql, hadoop, spark, data lake', role: 'Data Scientist' },
    { skills: 'html, css, javascript, react, node.js, mongodb, express, git, rest api, bootstrap', role: 'Web Developer' },
    { skills: 'html, css, javascript, angular, typescript, node.js, sql, git, rest api, firebase', role: 'Web Developer' },
    { skills: 'html, css, javascript, vue.js, node.js, postgresql, git, docker, rest api', role: 'Web Developer' },
    { skills: 'html, css, javascript, react, redux, node.js, express, mongodb, graphql, aws', role: 'Web Developer' },
    { skills: 'html, css, javascript, php, mysql, wordpress, jquery, bootstrap, rest api', role: 'Web Developer' },
    { skills: 'html, css, javascript, react, next.js, tailwind css, node.js, firebase, vercel', role: 'Web Developer' },
    { skills: 'html, css, javascript, angular, typescript, java, spring boot, mysql, rest api', role: 'Web Developer' },
    { skills: 'html, css, javascript, react, node.js, express, postgresql, docker, kubernetes', role: 'Web Developer' },
    { skills: 'html, css, javascript, vue.js, nuxt.js, node.js, mongodb, graphql, netlify', role: 'Web Developer' },
    { skills: 'html, css, javascript, react, sass, node.js, express, mysql, aws, git', role: 'Web Developer' },
    { skills: 'html, css, javascript, react, svelte, node.js, deno, postgresql, git, docker', role: 'Web Developer' },
    { skills: 'html, css, javascript, remix, astro, node.js, prisma, postgresql, vercel', role: 'Web Developer' },
    { skills: 'python, django, flask, sql, postgresql, rest api, docker, linux, git, redis', role: 'Backend Developer' },
    { skills: 'java, spring boot, microservices, sql, postgresql, docker, kubernetes, rest api, git', role: 'Backend Developer' },
    { skills: 'python, fastapi, sql, postgresql, redis, docker, kubernetes, aws, ci/cd, git', role: 'Backend Developer' },
    { skills: 'java, spring, hibernate, mysql, rest api, microservices, docker, jenkins, git', role: 'Backend Developer' },
    { skills: 'node.js, express, mongodb, postgresql, rest api, graphql, docker, aws, git', role: 'Backend Developer' },
    { skills: 'python, django, rest api, postgresql, redis, celery, docker, linux, nginx, git', role: 'Backend Developer' },
    { skills: 'go, microservices, grpc, postgresql, docker, kubernetes, redis, ci/cd, aws', role: 'Backend Developer' },
    { skills: 'java, spring boot, kafka, postgresql, docker, kubernetes, rest api, ci/cd, git', role: 'Backend Developer' },
    { skills: 'python, flask, sqlalchemy, postgresql, redis, docker, aws, rest api, git, linux', role: 'Backend Developer' },
    { skills: 'c#, .net, sql server, rest api, microservices, docker, azure, git, ci/cd', role: 'Backend Developer' },
    { skills: 'rust, python, postgresql, redis, docker, kubernetes, grpc, ci/cd, linux, git', role: 'Backend Developer' },
    { skills: 'scala, java, kafka, postgresql, spark, docker, kubernetes, ci/cd, aws, git', role: 'Backend Developer' },
    { skills: 'python, django, celery, rabbitmq, postgresql, redis, docker, nginx, aws, git', role: 'Backend Developer' },
    { skills: 'python, machine learning, deep learning, tensorflow, pytorch, mlops, docker, kubernetes, aws', role: 'ML Engineer' },
    { skills: 'python, machine learning, mlops, tensorflow, scikit-learn, docker, kubernetes, ci/cd, aws', role: 'ML Engineer' },
    { skills: 'python, deep learning, pytorch, tensorflow, computer vision, nlp, mlops, docker, aws', role: 'ML Engineer' },
    { skills: 'python, machine learning, deep learning, mlops, kubeflow, tensorflow, docker, gcp, ci/cd', role: 'ML Engineer' },
    { skills: 'python, machine learning, ai, tensorflow, keras, mlops, docker, aws sagemaker, airflow', role: 'ML Engineer' },
    { skills: 'python, deep learning, tensorflow, pytorch, mlops, feature engineering, docker, kubernetes', role: 'ML Engineer' },
    { skills: 'python, machine learning, scikit-learn, tensorflow, mlops, docker, aws, data pipeline, spark', role: 'ML Engineer' },
    { skills: 'python, machine learning, deep learning, nlp, computer vision, tensorflow, pytorch, mlops', role: 'ML Engineer' },
    { skills: 'python, ml pipeline, tensorflow, keras, docker, kubernetes, ci/cd, aws, mlflow', role: 'ML Engineer' },
    { skills: 'python, machine learning, deep learning, reinforcement learning, tensorflow, pytorch, mlops, docker', role: 'ML Engineer' },
    { skills: 'python, machine learning, deep learning, onnx, tensorrt, mlops, docker, edge computing', role: 'ML Engineer' },
    { skills: 'python, machine learning, deep learning, federated learning, tensorflow, mlops, docker, gcp', role: 'ML Engineer' },
    { skills: 'python, machine learning, automl, feature store, data pipeline, mlops, docker, aws', role: 'ML Engineer' }
];

// ─── CLIENT-SIDE ML: TF-IDF + Cosine Similarity Prediction ──────
function buildVocabulary() {
    const vocab = {};
    let idx = 0;
    TRAINING_DATA.forEach(item => {
        item.skills.toLowerCase().split(',').map(s => s.trim()).forEach(skill => {
            if (skill && !(skill in vocab)) { vocab[skill] = idx++; }
        });
    });
    return vocab;
}

function textToVector(text, vocab) {
    const vec = new Array(Object.keys(vocab).length).fill(0);
    text.toLowerCase().split(',').map(s => s.trim()).forEach(skill => {
        if (skill in vocab) vec[vocab[skill]] = 1;
    });
    return vec;
}

function cosineSimilarity(a, b) {
    let dot = 0, magA = 0, magB = 0;
    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        magA += a[i] * a[i];
        magB += b[i] * b[i];
    }
    magA = Math.sqrt(magA);
    magB = Math.sqrt(magB);
    return (magA && magB) ? dot / (magA * magB) : 0;
}

function predictJobRole(skillsText) {
    const vocab = buildVocabulary();
    const inputVec = textToVector(skillsText, vocab);

    // Calculate similarity with each training sample
    const roleSums = {};
    const roleCounts = {};
    TRAINING_DATA.forEach(item => {
        const trainVec = textToVector(item.skills, vocab);
        const sim = cosineSimilarity(inputVec, trainVec);
        if (!roleSums[item.role]) { roleSums[item.role] = 0; roleCounts[item.role] = 0; }
        roleSums[item.role] += sim;
        roleCounts[item.role]++;
    });

    // Average similarity per role
    const roleScores = {};
    let totalScore = 0;
    for (const role in roleSums) {
        roleScores[role] = roleSums[role] / roleCounts[role];
        totalScore += roleScores[role];
    }

    // Normalize to percentages
    const probs = {};
    let bestRole = null, bestScore = 0;
    for (const role in roleScores) {
        const pct = totalScore > 0 ? (roleScores[role] / totalScore) * 100 : 25;
        probs[role] = Math.round(pct * 100) / 100;
        if (pct > bestScore) { bestScore = pct; bestRole = role; }
    }

    return {
        predicted: bestRole,
        confidence: Math.round(bestScore * 100) / 100,
        probabilities: probs
    };
}

// ─── SKILL EXTRACTION ────────────────────────────────────────────
function extractSkills(text) {
    const textLower = text.toLowerCase();
    const foundSkills = {};

    for (const [category, skills] of Object.entries(SKILL_DATABASE)) {
        const categorySkills = [];
        for (const skill of skills) {
            if (skill.length <= 3) {
                const pattern = new RegExp('\\b' + skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
                if (pattern.test(textLower)) {
                    categorySkills.push(skill.length <= 3 ? skill.toUpperCase() : skill.charAt(0).toUpperCase() + skill.slice(1));
                }
            } else {
                if (textLower.includes(skill)) {
                    categorySkills.push(skill.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
                }
            }
        }
        if (categorySkills.length) foundSkills[category] = categorySkills;
    }
    return foundSkills;
}

// ─── INFORMATION EXTRACTION ──────────────────────────────────────
function extractName(text) {
    const lines = text.trim().split('\n');
    for (let i = 0; i < Math.min(5, lines.length); i++) {
        const line = lines[i].trim();
        if (line && line.length > 2 && line.length < 50) {
            const clean = line.replace(/[^a-zA-Z\s]/g, '').trim();
            const words = clean.split(/\s+/);
            if (clean && words.length >= 2 && words.length <= 4) {
                const keywords = ['resume', 'curriculum', 'vitae', 'objective', 'summary', 'education',
                    'experience', 'skills', 'contact', 'phone', 'email', 'address'];
                if (!keywords.some(k => clean.toLowerCase().includes(k))) {
                    return clean.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
                }
            }
        }
    }
    return 'Candidate';
}

function extractEmail(text) {
    const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    return match ? match[0] : null;
}

function extractPhone(text) {
    const match = text.match(/[\+]?[0-9]{1,3}[-.\s]?[\(]?[0-9]{1,4}[\)]?[-.\s]?[0-9]{3,4}[-.\s]?[0-9]{3,4}/);
    return match ? match[0] : null;
}

// ─── RESUME SCORING ──────────────────────────────────────────────
function calculateResumeScore(skillsDict, text) {
    let score = 0;
    const totalSkills = Object.values(skillsDict).reduce((a, b) => a + b.length, 0);
    const skillCategories = Object.keys(skillsDict).length;
    score += Math.min(totalSkills * 2.5, 35);
    score += Math.min(skillCategories * 3, 15);

    const wordCount = text.split(/\s+/).length;
    if (wordCount > 500) score += 10;
    else if (wordCount > 300) score += 7;
    else if (wordCount > 150) score += 5;
    else score += 2;

    const eduKeywords = ['bachelor', 'master', 'phd', 'degree', 'university', 'college',
        'b.tech', 'm.tech', 'b.e', 'm.e', 'bsc', 'msc', 'mba', 'certification'];
    score += Math.min(eduKeywords.filter(k => text.toLowerCase().includes(k)).length * 2.5, 10);

    const expKeywords = ['experience', 'project', 'developed', 'implemented', 'designed',
        'managed', 'led', 'created', 'built', 'deployed', 'optimized',
        'intern', 'worked', 'contributed', 'achieved'];
    score += Math.min(expKeywords.filter(k => text.toLowerCase().includes(k)).length * 2, 15);

    if (extractEmail(text)) score += 2.5;
    if (extractPhone(text)) score += 2.5;

    const profKeywords = ['github', 'linkedin', 'portfolio', 'publication', 'award',
        'volunteer', 'hackathon', 'open source', 'conference', 'certificate'];
    score += Math.min(profKeywords.filter(k => text.toLowerCase().includes(k)).length * 2, 10);

    return Math.min(Math.round(score), 100);
}

// ─── CAREER RECOMMENDATIONS ─────────────────────────────────────
const CAREER_RECOMMENDATIONS = {
    'Data Scientist': {
        skills_to_learn: ['Advanced Statistics', 'A/B Testing', 'Causal Inference', 'MLOps', 'Cloud Deployment', 'Business Intelligence'],
        certifications: ['Google Data Analytics', 'IBM Data Science', 'AWS Machine Learning Specialty', 'TensorFlow Developer Certificate'],
        career_path: 'Junior Data Analyst → Data Scientist → Senior Data Scientist → Lead/Principal DS → Chief Data Officer',
        salary_range: '₹6L - ₹25L (India) | $80K - $160K (US)',
        top_companies: ['Google', 'Meta', 'Amazon', 'Microsoft', 'Netflix', 'Flipkart', 'Swiggy']
    },
    'Web Developer': {
        skills_to_learn: ['System Design', 'WebSockets', 'Progressive Web Apps', 'Web Security', 'Performance Optimization', 'Accessibility'],
        certifications: ['Meta Front-End Developer', 'AWS Cloud Practitioner', 'Google UX Design', 'MongoDB Developer'],
        career_path: 'Junior Developer → Full Stack Developer → Senior Developer → Tech Lead → Engineering Manager',
        salary_range: '₹4L - ₹20L (India) | $70K - $150K (US)',
        top_companies: ['Google', 'Shopify', 'Stripe', 'Vercel', 'Atlassian', 'Razorpay', 'Zerodha']
    },
    'Backend Developer': {
        skills_to_learn: ['System Design', 'Distributed Systems', 'Message Queues', 'Caching Strategies', 'Database Optimization', 'Security'],
        certifications: ['AWS Solutions Architect', 'Google Cloud Engineer', 'Docker Certified Associate', 'Kubernetes Administrator'],
        career_path: 'Junior Backend Dev → Backend Developer → Senior Backend Dev → Staff Engineer → VP Engineering',
        salary_range: '₹5L - ₹22L (India) | $80K - $170K (US)',
        top_companies: ['Amazon', 'Google', 'Uber', 'Stripe', 'PayPal', 'PhonePe', 'Cred']
    },
    'ML Engineer': {
        skills_to_learn: ['MLOps Advanced', 'Model Optimization', 'Edge Deployment', 'Distributed Training', 'A/B Testing for ML', 'Feature Stores'],
        certifications: ['Google ML Engineer', 'AWS ML Specialty', 'TensorFlow Developer', 'MLOps Specialization'],
        career_path: 'ML Intern → ML Engineer → Senior ML Engineer → Staff ML Engineer → Head of ML/AI',
        salary_range: '₹8L - ₹30L (India) | $100K - $200K (US)',
        top_companies: ['DeepMind', 'OpenAI', 'Google Brain', 'Meta AI', 'NVIDIA', 'Tesla AI']
    }
};

// ─── CHATBOT RESPONSES ───────────────────────────────────────────
const CHATBOT_RESPONSES = {
    resume: [
        "📝 **Resume Tips:**\n\n1. Keep it concise (1-2 pages)\n2. Use action verbs (Developed, Implemented, Designed)\n3. Quantify achievements (Improved performance by 40%)\n4. Tailor it for each job application\n5. Include relevant projects and certifications\n6. Use clean, professional formatting\n7. Add a strong summary/objective section",
        "💡 Your resume should tell a story of growth. Start with your strongest section. For freshers, lead with projects and skills. For experienced professionals, lead with work experience."
    ],
    interview: [
        "🎯 **Interview Preparation Guide:**\n\n1. **Research** the company thoroughly\n2. **Practice** STAR method for behavioral questions\n3. **Prepare** 2-3 stories about your achievements\n4. **Review** common technical questions for your role\n5. **Mock interviews** - practice with friends or online platforms\n6. **Body language** - maintain eye contact, sit straight\n7. **Questions** - always have 3-5 questions ready for the interviewer",
        "🔥 **Top Interview Tips:**\n- Arrive 10 minutes early\n- Bring extra copies of your resume\n- Be specific with examples\n- Show enthusiasm and curiosity\n- Follow up with a thank-you email within 24 hours"
    ],
    career: [
        "🚀 **Career Guidance:**\n\n1. **Identify** your strengths and interests\n2. **Build** a strong portfolio/GitHub profile\n3. **Network** - attend meetups, conferences, hackathons\n4. **Learn** continuously - take online courses\n5. **Contribute** to open-source projects\n6. **Get certified** in your area of expertise\n7. **Seek mentorship** from industry professionals"
    ],
    skills: [
        "🛠️ **Most In-Demand Skills 2025:**\n\n**Tech:** AI/ML, Cloud Computing, Cybersecurity, Data Engineering\n**Web:** React, Next.js, TypeScript, Node.js\n**Data:** Python, SQL, Tableau, Spark\n**Soft Skills:** Communication, Problem-Solving, Teamwork, Adaptability\n\nFocus on building T-shaped skills - deep in one area, broad knowledge across others."
    ],
    salary: [
        "💰 **Salary Negotiation Tips:**\n\n1. Research market rates on Glassdoor, Levels.fyi\n2. Know your worth based on skills + experience\n3. Never share your current salary first\n4. Negotiate the total package, not just base\n5. Be confident but professional\n6. Have a BATNA (Best Alternative)\n7. Get the offer in writing"
    ],
    default: [
        "I'm your SmartHire AI assistant! 🤖 I can help you with:\n\n• **Resume improvement** tips\n• **Interview preparation** strategies\n• **Career guidance** and roadmaps\n• **Skill recommendations** for your target role\n• **Salary negotiation** advice\n\nJust ask me anything about your career! 😊",
        "Happy to help! Try asking me about:\n- How to improve my resume?\n- Interview tips for software roles\n- Career path for data science\n- What skills should I learn?\n- Salary expectations for developers"
    ]
};

function getChatbotResponse(message) {
    const msg = message.toLowerCase();
    if (['resume', 'cv', 'format', 'template'].some(w => msg.includes(w)))
        return CHATBOT_RESPONSES.resume[Math.floor(Math.random() * CHATBOT_RESPONSES.resume.length)];
    if (['interview', 'hr', 'question', 'prepare', 'crack'].some(w => msg.includes(w)))
        return CHATBOT_RESPONSES.interview[Math.floor(Math.random() * CHATBOT_RESPONSES.interview.length)];
    if (['career', 'path', 'roadmap', 'future', 'grow'].some(w => msg.includes(w)))
        return CHATBOT_RESPONSES.career[0];
    if (['skill', 'learn', 'technology', 'demand', 'trending'].some(w => msg.includes(w)))
        return CHATBOT_RESPONSES.skills[0];
    if (['salary', 'pay', 'package', 'ctc', 'negotiate'].some(w => msg.includes(w)))
        return CHATBOT_RESPONSES.salary[0];
    return CHATBOT_RESPONSES.default[Math.floor(Math.random() * CHATBOT_RESPONSES.default.length)];
}


// ═══════════════════════════════════════════════════════════════════
//  UI INITIALIZATION
// ═══════════════════════════════════════════════════════════════════

// ─── Navbar ───
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle) {
        navToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
    window.addEventListener('scroll', () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Set active nav link
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        const linkPage = href.split('/').pop() || 'index.html';
        if (linkPage === currentPage || (linkPage === 'index.html' && (currentPage === '' || currentPage === '/'))) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Hero stats counter
    document.querySelectorAll('.hero-stat-number').forEach(el => {
        const target = parseInt(el.dataset.target);
        if (!target) return;
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current).toLocaleString() + (target >= 1000 ? '+' : target === 95 ? '%' : '+');
        }, 30);
    });
});

// ─── Upload Page Logic (CLIENT-SIDE PDF PARSING) ─────────────────
function initUploadPage() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const fileInfo = document.getElementById('fileInfo');
    const fileName = document.getElementById('fileName');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const progressContainer = document.getElementById('uploadProgress');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');

    if (!uploadArea) return;

    uploadArea.addEventListener('click', () => fileInput.click());
    uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('drag-over'); });
    uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('drag-over'));
    uploadArea.addEventListener('drop', e => {
        e.preventDefault(); uploadArea.classList.remove('drag-over');
        if (e.dataTransfer.files.length) { fileInput.files = e.dataTransfer.files; handleFileSelect(); }
    });
    fileInput.addEventListener('change', handleFileSelect);

    function handleFileSelect() {
        const file = fileInput.files[0];
        if (!file) return;
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            alert('Please upload a PDF file only.');
            fileInput.value = ''; return;
        }
        fileName.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
        fileInfo.classList.add('visible');
        analyzeBtn.style.display = 'inline-flex';
    }

    if (analyzeBtn) analyzeBtn.addEventListener('click', analyzeResume);

    async function analyzeResume() {
        const file = fileInput.files[0];
        if (!file) { alert('Please select a file first.'); return; }

        // Show progress
        progressContainer.classList.add('visible');
        analyzeBtn.disabled = true;
        analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';

        const steps = ['Reading PDF file...', 'Extracting text...', 'Identifying skills...', 'Running ML prediction...', 'Calculating score...'];
        let progress = 0;
        const interval = setInterval(() => {
            progress += 2;
            if (progress > 85) progress = 85;
            progressBar.style.width = progress + '%';
            progressText.textContent = steps[Math.min(Math.floor(progress / 20), steps.length - 1)];
        }, 100);

        try {
            // CLIENT-SIDE PDF PARSING using PDF.js
            let extractedText = '';

            if (window.pdfjsLib) {
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;

                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    const pageText = textContent.items.map(item => item.str).join(' ');
                    extractedText += pageText + '\n';
                }
            } else {
                // Fallback: read as text (won't work for most PDFs but handles text-based ones)
                extractedText = await file.text();
            }

            extractedText = extractedText.trim();

            if (!extractedText || extractedText.length < 20) {
                clearInterval(interval);
                alert('Could not extract text from PDF. Please ensure the PDF contains readable text (not scanned images).');
                resetUpload();
                return;
            }

            // Extract information (all client-side)
            const candidateName = extractName(extractedText);
            const email = extractEmail(extractedText);
            const phone = extractPhone(extractedText);
            const skillsDict = extractSkills(extractedText);

            // Flatten skills for prediction
            const allSkills = [];
            for (const catSkills of Object.values(skillsDict)) {
                allSkills.push(...catSkills);
            }
            const skillsText = allSkills.join(', ');

            // ML Prediction (client-side)
            let prediction = { predicted: null, confidence: 0, probabilities: {} };
            if (allSkills.length > 0) {
                prediction = predictJobRole(skillsText);
            }

            // Calculate resume score
            const resumeScore = calculateResumeScore(skillsDict, extractedText);

            // Get recommendations
            const recommendations = CAREER_RECOMMENDATIONS[prediction.predicted] || CAREER_RECOMMENDATIONS['Web Developer'];

            // Build result object (same format as the Flask API)
            const result = {
                success: true,
                candidate: { name: candidateName, email, phone },
                extracted_text: extractedText.substring(0, 3000),
                skills: skillsDict,
                all_skills: allSkills,
                total_skills_count: allSkills.length,
                prediction: {
                    job_role: prediction.predicted || 'Unable to predict (upload a more detailed resume)',
                    confidence: prediction.confidence,
                    all_probabilities: prediction.probabilities
                },
                resume_score: resumeScore,
                recommendations,
                timestamp: new Date().toISOString()
            };

            clearInterval(interval);
            progressBar.style.width = '100%';
            progressText.textContent = 'Analysis complete!';

            // Save to localStorage and redirect
            localStorage.setItem('smartHireResult', JSON.stringify(result));
            setTimeout(() => window.location.href = 'dashboard.html', 800);

        } catch (err) {
            clearInterval(interval);
            console.error('PDF parsing error:', err);
            alert('Error analyzing resume. Please try a different PDF file.');
            resetUpload();
        }
    }

    function resetUpload() {
        progressContainer.classList.remove('visible');
        progressBar.style.width = '0%';
        analyzeBtn.disabled = false;
        analyzeBtn.innerHTML = '<i class="fas fa-search"></i> Analyze Resume';
    }
}
document.addEventListener('DOMContentLoaded', initUploadPage);

// ─── Resume Improvement Suggestions Engine ───
function generateImprovementSuggestions(data) {
    const suggestions = [];
    const text = (data.extracted_text || '').toLowerCase();
    const allSkills = data.all_skills || [];
    const score = data.resume_score || 0;
    const role = (data.prediction && data.prediction.job_role) || '';
    const wordCount = text.split(/\s+/).length;

    // ── 1. Missing Skills Analysis ──
    const ROLE_ESSENTIAL_SKILLS = {
        'Data Scientist': ['python', 'machine learning', 'sql', 'statistics', 'pandas', 'numpy', 'tensorflow', 'deep learning', 'data visualization'],
        'Web Developer': ['html', 'css', 'javascript', 'react', 'node.js', 'git', 'responsive design', 'rest api', 'typescript'],
        'ML Engineer': ['python', 'tensorflow', 'pytorch', 'docker', 'kubernetes', 'mlops', 'deep learning', 'sql', 'aws'],
        'Software Developer': ['java', 'python', 'git', 'sql', 'data structures', 'algorithms', 'rest api', 'unit testing', 'agile'],
        'DevOps Engineer': ['docker', 'kubernetes', 'aws', 'linux', 'ci/cd', 'terraform', 'jenkins', 'git', 'monitoring'],
        'Mobile Developer': ['react native', 'flutter', 'swift', 'kotlin', 'firebase', 'rest api', 'git', 'ui/ux', 'agile'],
        'Cloud Engineer': ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'linux', 'networking', 'security'],
        'Cybersecurity Analyst': ['networking', 'linux', 'firewalls', 'penetration testing', 'siem', 'encryption', 'security', 'python', 'compliance']
    };
    const essentialSkills = ROLE_ESSENTIAL_SKILLS[role] || ROLE_ESSENTIAL_SKILLS['Software Developer'];
    const lowerSkills = allSkills.map(s => s.toLowerCase());
    const missingSkills = essentialSkills.filter(s => !lowerSkills.some(ls => ls.includes(s) || s.includes(ls)));
    if (missingSkills.length > 0) {
        missingSkills.slice(0, 5).forEach(s => {
            suggestions.push({
                type: 'missing_skill', priority: 'high', icon: 'fa-code', color: '#FF6B9D',
                text: `Add <strong>${s.charAt(0).toUpperCase() + s.slice(1)}</strong> to your skill set for ${role} roles`,
                category: 'Missing Skills'
            });
        });
    }
    if (allSkills.length < 5) {
        suggestions.push({
            type: 'missing_skill', priority: 'high', icon: 'fa-exclamation-triangle', color: '#FF6B9D',
            text: 'Your resume has very few skills listed. Add at least <strong>8-10 relevant technical skills</strong>',
            category: 'Missing Skills'
        });
    }

    // ── 2. Weak Sections Detection ──
    const SECTION_KEYWORDS = {
        summary: ['summary', 'objective', 'profile', 'about me', 'career objective'],
        education: ['education', 'degree', 'university', 'college', 'bachelor', 'master', 'b.tech', 'm.tech', 'b.e', 'b.sc'],
        experience: ['experience', 'intern', 'worked at', 'employed', 'company', 'role', 'position', 'responsibilities'],
        projects: ['project', 'developed', 'built', 'created', 'implemented', 'designed', 'application'],
        certifications: ['certification', 'certified', 'certificate', 'coursera', 'udemy', 'aws certified', 'google certified'],
        achievements: ['achievement', 'award', 'honor', 'hackathon', 'competition', 'winner', 'ranked', 'topper', 'scholarship'],
        contact: ['email', 'phone', 'linkedin', 'github', 'portfolio', 'website']
    };
    const sectionStatus = {};
    for (const [section, keywords] of Object.entries(SECTION_KEYWORDS)) {
        sectionStatus[section] = keywords.some(kw => text.includes(kw));
    }
    if (!sectionStatus.summary) {
        suggestions.push({
            type: 'weak_section', priority: 'high', icon: 'fa-align-left', color: '#FFC857',
            text: 'Add a <strong>Professional Summary</strong> section (2-3 lines) at the top of your resume',
            category: 'Weak Sections'
        });
    }
    if (!sectionStatus.projects) {
        suggestions.push({
            type: 'weak_section', priority: 'high', icon: 'fa-project-diagram', color: '#FFC857',
            text: 'Add a <strong>Projects</strong> section with 2-3 relevant projects showcasing your skills',
            category: 'Weak Sections'
        });
    }
    if (!sectionStatus.experience) {
        suggestions.push({
            type: 'weak_section', priority: 'medium', icon: 'fa-briefcase', color: '#FFC857',
            text: 'Include <strong>internship or work experience</strong>. Even volunteer work or freelance counts',
            category: 'Weak Sections'
        });
    }
    if (!sectionStatus.certifications) {
        suggestions.push({
            type: 'weak_section', priority: 'medium', icon: 'fa-certificate', color: '#FFC857',
            text: 'Add <strong>certifications</strong> from platforms like Coursera, Udemy, or AWS to boost credibility',
            category: 'Weak Sections'
        });
    }
    if (!sectionStatus.achievements) {
        suggestions.push({
            type: 'weak_section', priority: 'low', icon: 'fa-trophy', color: '#FFC857',
            text: 'Include an <strong>Achievements</strong> section — hackathons, coding contests, or academic awards',
            category: 'Weak Sections'
        });
    }
    if (!text.includes('linkedin')) {
        suggestions.push({
            type: 'weak_section', priority: 'medium', icon: 'fa-linkedin', color: '#0077B5',
            text: 'Add your <strong>LinkedIn profile URL</strong> — recruiters actively look for it',
            category: 'Weak Sections'
        });
    }
    if (!text.includes('github')) {
        suggestions.push({
            type: 'weak_section', priority: 'medium', icon: 'fa-github', color: '#FFC857',
            text: 'Include your <strong>GitHub profile link</strong> to showcase your coding portfolio',
            category: 'Weak Sections'
        });
    }

    // ── 3. Grammar & Formatting Issues ──
    const WEAK_VERBS = ['did', 'made', 'helped', 'was responsible for', 'worked on', 'assisted'];
    const ACTION_VERBS_SUGGESTION = 'developed, implemented, designed, optimized, architected, spearheaded, streamlined';
    const foundWeakVerbs = WEAK_VERBS.filter(v => text.includes(v));
    if (foundWeakVerbs.length > 0) {
        suggestions.push({
            type: 'grammar', priority: 'medium', icon: 'fa-pen-fancy', color: '#6C63FF',
            text: `Replace weak verbs like "<strong>${foundWeakVerbs.slice(0, 3).join(', ')}</strong>" with action verbs: <em>${ACTION_VERBS_SUGGESTION}</em>`,
            category: 'Grammar & Writing'
        });
    }
    if (wordCount < 150) {
        suggestions.push({
            type: 'grammar', priority: 'high', icon: 'fa-file-word', color: '#6C63FF',
            text: 'Resume is too <strong>short</strong> (~' + wordCount + ' words). Aim for <strong>400-700 words</strong> with detailed descriptions',
            category: 'Grammar & Writing'
        });
    } else if (wordCount > 1000) {
        suggestions.push({
            type: 'grammar', priority: 'medium', icon: 'fa-file-word', color: '#6C63FF',
            text: 'Resume is too <strong>long</strong> (~' + wordCount + ' words). Keep it <strong>concise (1-2 pages)</strong> for freshers',
            category: 'Grammar & Writing'
        });
    }
    const personalPronouns = (text.match(/\b(i am|i have|my |i was|i did|i can)\b/gi) || []).length;
    if (personalPronouns > 5) {
        suggestions.push({
            type: 'grammar', priority: 'medium', icon: 'fa-user-edit', color: '#6C63FF',
            text: 'Avoid excessive <strong>first-person pronouns</strong> (I, my). Use bullet points starting with action verbs instead',
            category: 'Grammar & Writing'
        });
    }
    if (!/\d+%|\d+\+|\d+ users|\d+ projects/i.test(text)) {
        suggestions.push({
            type: 'grammar', priority: 'high', icon: 'fa-chart-line', color: '#6C63FF',
            text: 'Add <strong>quantifiable achievements</strong> — e.g., "Improved API speed by 40%" or "Managed 5+ projects"',
            category: 'Grammar & Writing'
        });
    }

    // ── 4. Project Suggestions Based on Role ──
    const PROJECT_SUGGESTIONS = {
        'Data Scientist': ['ML prediction model using Scikit-learn', 'EDA dashboard with Plotly/Streamlit', 'NLP sentiment analysis project', 'Time series forecasting model'],
        'Web Developer': ['Full-stack CRUD app with React + Node.js', 'Portfolio website with animations', 'E-commerce platform with payment integration', 'Real-time chat app with WebSocket'],
        'ML Engineer': ['End-to-end ML pipeline with MLflow', 'Computer vision object detection', 'Recommendation system', 'Model deployment with Docker + FastAPI'],
        'Software Developer': ['Task management app with REST API', 'Library management system', 'File compression tool', 'Multi-threaded web scraper'],
        'DevOps Engineer': ['CI/CD pipeline with Jenkins/GitHub Actions', 'Kubernetes cluster deployment', 'Infrastructure as Code with Terraform', 'Monitoring dashboard with Grafana'],
        'Mobile Developer': ['Weather app with API integration', 'Social media clone', 'Expense tracker with charts', 'E-learning app with offline support'],
        'Cloud Engineer': ['Serverless app on AWS Lambda', 'Multi-region deployment', 'Cloud cost optimizer tool', 'Automated backup system'],
        'Cybersecurity Analyst': ['Vulnerability scanner tool', 'Network traffic analyzer', 'Password strength checker', 'Encryption/decryption utility']
    };
    const projectSuggestions = PROJECT_SUGGESTIONS[role] || PROJECT_SUGGESTIONS['Software Developer'];
    if (!sectionStatus.projects || score < 60) {
        projectSuggestions.slice(0, 3).forEach(p => {
            suggestions.push({
                type: 'project', priority: 'high', icon: 'fa-laptop-code', color: '#00D4AA',
                text: `Build: <strong>${p}</strong>`, category: 'Projects to Add'
            });
        });
    }

    // ── 5. Score-based General Tips ──
    if (score < 40) {
        suggestions.push({
            type: 'general', priority: 'high', icon: 'fa-exclamation-circle', color: '#FF6B9D',
            text: 'Your resume needs <strong>significant improvement</strong>. Focus on adding skills, projects, and proper formatting',
            category: 'General'
        });
    }
    if (!sectionStatus.education) {
        suggestions.push({
            type: 'weak_section', priority: 'high', icon: 'fa-graduation-cap', color: '#FFC857',
            text: 'Add your <strong>Education</strong> section with degree, university, CGPA/percentage, and graduation year',
            category: 'Weak Sections'
        });
    }

    // Sort by priority
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    suggestions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

    return suggestions;
}

function renderImprovementSuggestions(suggestions) {
    const container = document.getElementById('improvementList');
    if (!container) return;

    if (suggestions.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:30px;color:var(--accent-2)">
                <i class="fas fa-check-circle" style="font-size:2.5rem;margin-bottom:12px"></i>
                <h3>Great Resume! 🎉</h3>
                <p style="color:var(--text-secondary);margin-top:6px">Your resume looks well-structured. Keep it updated!</p>
            </div>`;
        return;
    }

    // Group by category
    const grouped = {};
    suggestions.forEach(s => {
        if (!grouped[s.category]) grouped[s.category] = [];
        grouped[s.category].push(s);
    });

    let html = '';
    for (const [category, items] of Object.entries(grouped)) {
        html += `<div class="suggestion-category">
            <h4 class="suggestion-cat-title">${category}</h4>`;
        items.forEach((s, i) => {
            const priorityBadge = s.priority === 'high' ? '<span class="priority-badge high">High</span>' :
                s.priority === 'medium' ? '<span class="priority-badge medium">Medium</span>' : '<span class="priority-badge low">Low</span>';
            html += `
                <div class="suggestion-item" style="--delay:${i * 0.05}s">
                    <div class="suggestion-check" style="color:${s.color}"><i class="fas ${s.icon}"></i></div>
                    <div class="suggestion-content">
                        <span class="suggestion-text">${s.text}</span>
                        ${priorityBadge}
                    </div>
                </div>`;
        });
        html += `</div>`;
    }

    container.innerHTML = html;

    // Update counter
    const counter = document.getElementById('suggestionsCount');
    if (counter) {
        const high = suggestions.filter(s => s.priority === 'high').length;
        counter.textContent = `${suggestions.length} suggestions found (${high} high priority)`;
    }
}

// ─── Dashboard Page Logic ───
function initDashboard() {
    if (!document.getElementById('dashboardContent')) return;

    const data = JSON.parse(localStorage.getItem('smartHireResult'));
    if (!data) {
        document.getElementById('dashboardContent').innerHTML = `
            <div class="dashboard-empty">
                <i class="fas fa-cloud-upload-alt"></i>
                <h2>No Resume Analyzed Yet</h2>
                <p>Upload your resume to see your personalized dashboard.</p>
                <a href="upload.html" class="btn btn-primary" style="margin-top:20px"><i class="fas fa-upload"></i> Upload Resume</a>
            </div>`;
        return;
    }

    // Candidate info
    document.getElementById('candidateName').textContent = data.candidate.name || 'Candidate';
    document.getElementById('candidateEmail').textContent = data.candidate.email || 'N/A';
    document.getElementById('candidatePhone').textContent = data.candidate.phone || 'N/A';

    // Score circle
    const score = data.resume_score || 0;
    document.getElementById('scoreValue').textContent = score;
    const scoreCircle = document.getElementById('scoreCircle');
    setTimeout(() => {
        scoreCircle.style.background = `conic-gradient(${score >= 70 ? '#00D4AA' : score >= 40 ? '#FFC857' : '#FF6B9D'} ${score * 3.6}deg, rgba(255,255,255,0.05) 0deg)`;
    }, 300);

    // Predicted role
    document.getElementById('predictedRole').textContent = data.prediction.job_role;
    document.getElementById('confidence').textContent = `Confidence: ${data.prediction.confidence}%`;

    // Skills tags
    const skillsContainer = document.getElementById('skillsTags');
    const catClass = { web: 'cat-web', data_science: 'cat-data', ai_ml: 'cat-data', cloud: 'cat-cloud', database: 'cat-db' };
    for (const [cat, skills] of Object.entries(data.skills)) {
        skills.forEach(s => {
            const tag = document.createElement('span');
            tag.className = `skill-tag ${catClass[cat] || ''}`;
            tag.textContent = s;
            skillsContainer.appendChild(tag);
        });
    }

    // Probabilities
    const probContainer = document.getElementById('probabilities');
    if (data.prediction.all_probabilities) {
        const sorted = Object.entries(data.prediction.all_probabilities).sort((a, b) => b[1] - a[1]);
        const colors = ['#6C63FF', '#00D4AA', '#FF6B9D', '#FFC857'];
        sorted.forEach(([role, prob], i) => {
            probContainer.innerHTML += `
                <div class="prob-item"><div class="prob-label"><span>${role}</span><span>${prob}%</span></div>
                <div class="prob-bar"><div class="prob-fill" style="width:${prob}%;background:${colors[i % 4]}"></div></div></div>`;
        });
    }

    // Recommendations
    if (data.recommendations) {
        const rec = data.recommendations;
        const recSkills = document.getElementById('recSkills');
        const recCerts = document.getElementById('recCerts');
        const recPath = document.getElementById('recPath');
        const recSalary = document.getElementById('recSalary');
        const recCompanies = document.getElementById('recCompanies');

        if (recSkills) rec.skills_to_learn.forEach(s => recSkills.innerHTML += `<li><i class="fas fa-circle"></i> ${s}</li>`);
        if (recCerts) rec.certifications.forEach(c => recCerts.innerHTML += `<li><i class="fas fa-circle"></i> ${c}</li>`);
        if (recPath) recPath.textContent = rec.career_path;
        if (recSalary) recSalary.textContent = rec.salary_range;
        if (recCompanies) recCompanies.textContent = rec.top_companies.join(', ');
    }

    // Extracted text
    const textBox = document.getElementById('extractedText');
    if (textBox) textBox.textContent = data.extracted_text || '';

    // ✅ Resume Improvement Suggestions
    const suggestions = generateImprovementSuggestions(data);
    renderImprovementSuggestions(suggestions);
}
document.addEventListener('DOMContentLoaded', initDashboard);

// ─── Interview Page ───
const INTERVIEW_DATA = {
    roadmap: [
        { step: 1, title: 'Resume Building', duration: '1-2 weeks', description: 'Create ATS-friendly resume with quantified achievements. Use action verbs and keep it under 2 pages.' },
        { step: 2, title: 'Core CS Fundamentals', duration: '4-6 weeks', description: 'Review Data Structures, Algorithms, OOP concepts, DBMS, OS, and Computer Networks.' },
        { step: 3, title: 'Coding Practice', duration: '8-12 weeks', description: 'Solve 200+ problems on LeetCode/HackerRank. Focus on Arrays, Strings, Trees, Graphs, and DP.' },
        { step: 4, title: 'System Design', duration: '3-4 weeks', description: 'Learn system design basics: load balancing, caching, database sharding, microservices.' },
        { step: 5, title: 'Behavioral Preparation', duration: '1-2 weeks', description: 'Prepare STAR format answers. Practice common HR questions. Research company values.' },
        { step: 6, title: 'Mock Interviews', duration: '2-3 weeks', description: 'Practice with peers, use Pramp/Interviewing.io. Record and review your performance.' }
    ],
    technical_tips: [
        'Always think aloud during coding interviews',
        'Clarify requirements before starting to code',
        'Start with brute force, then optimize',
        'Test your solution with edge cases',
        'Know time/space complexity of your approach',
        'Practice writing clean, readable code',
        'Learn to use whiteboard effectively',
        'Review your projects thoroughly - expect deep dives'
    ],
    hr_tips: [
        "Research the company's mission, values, and recent news",
        'Prepare your "Tell me about yourself" in 2 minutes',
        'Use STAR method: Situation, Task, Action, Result',
        'Have 3-5 thoughtful questions for the interviewer',
        "Be honest about what you don't know",
        'Show enthusiasm and cultural fit',
        'Follow up with a thank-you email within 24 hours',
        'Negotiate salary only after receiving an offer'
    ],
    mock_questions: {
        technical: [
            'What is the difference between a stack and a queue?',
            'Explain the concept of polymorphism with an example.',
            'How does a hash map work internally?',
            'What is the difference between SQL and NoSQL databases?',
            'Explain REST API and its HTTP methods.',
            'What is the difference between process and thread?',
            'Explain the concept of normalization in DBMS.',
            'What are design patterns? Name a few with use cases.'
        ],
        hr: [
            'Tell me about yourself.',
            'Why do you want to work at our company?',
            'What is your greatest strength and weakness?',
            'Where do you see yourself in 5 years?',
            'Describe a challenging situation and how you handled it.',
            'Why should we hire you?',
            'Tell me about a team project you worked on.',
            'How do you handle pressure and tight deadlines?'
        ],
        coding: [
            'Reverse a linked list',
            "Find the maximum subarray sum (Kadane's Algorithm)",
            'Check if a string is a palindrome',
            'Implement binary search',
            'Find the first non-repeating character in a string',
            'Merge two sorted arrays',
            'Find if a binary tree is balanced',
            'Implement LRU Cache'
        ]
    }
};

function renderInterviewData(data) {
    const roadmapEl = document.getElementById('roadmapTimeline');
    if (roadmapEl) {
        roadmapEl.innerHTML = '';
        data.roadmap.forEach(step => {
            roadmapEl.innerHTML += `
                <div class="roadmap-step"><h3>Step ${step.step}: ${step.title}</h3>
                <div class="step-duration"><i class="fas fa-clock"></i> ${step.duration}</div>
                <p>${step.description}</p></div>`;
        });
    }

    const techTips = document.getElementById('techTips');
    const hrTips = document.getElementById('hrTips');
    if (techTips) { techTips.innerHTML = ''; data.technical_tips.forEach(t => techTips.innerHTML += `<li>${t}</li>`); }
    if (hrTips) { hrTips.innerHTML = ''; data.hr_tips.forEach(t => hrTips.innerHTML += `<li>${t}</li>`); }

    window.mockQuestions = data.mock_questions;
    showMockQuestions('technical');
}

function initInterviewPage() {
    if (!document.getElementById('interviewContent')) return;
    // Directly use local data — no server needed
    renderInterviewData(INTERVIEW_DATA);
}

function showMockQuestions(type) {
    document.querySelectorAll('.mock-tab').forEach(t => t.classList.toggle('active', t.dataset.type === type));
    const list = document.getElementById('mockList');
    if (!list) return;
    list.innerHTML = '';
    if (window.mockQuestions && window.mockQuestions[type]) {
        window.mockQuestions[type].forEach((q, i) => list.innerHTML += `<li><strong>Q${i + 1}:</strong> ${q}</li>`);
    }
}
document.addEventListener('DOMContentLoaded', initInterviewPage);

// ─── Aptitude Page (Data loaded from aptitude-data.js) ───
// APTITUDE_DATA and YOUTUBE_CHANNELS are defined in aptitude-data.js

function renderAptitudeQuestions(questions, total, container) {
    container.innerHTML = '';
    window.aptitudeState = { total: questions.length, correct: 0, answered: 0 };
    const scoreSummary = document.getElementById('scoreSummary');
    if (scoreSummary) scoreSummary.classList.remove('visible');

    questions.forEach((q, qi) => {
        let optionsHtml = q.options.map((opt, oi) =>
            `<button class="option-btn" data-qi="${qi}" data-oi="${oi}" data-correct="${q.answer}" onclick="checkAnswer(this, ${qi}, ${oi}, ${q.answer})">${opt}</button>`
        ).join('');
        container.innerHTML += `
            <div class="question-card" id="q${qi}">
                <div class="q-number">Question ${qi + 1} of ${total || questions.length}</div>
                <div class="q-text">${q.question}</div>
                <div class="options-list">${optionsHtml}</div>
                <div class="explanation" id="exp${qi}">💡 ${q.explanation}</div>
            </div>`;
    });
}

function renderYouTubeChannels(category) {
    const ytContainer = document.getElementById('youtubeChannels');
    if (!ytContainer || typeof YOUTUBE_CHANNELS === 'undefined') return;
    const channels = YOUTUBE_CHANNELS[category] || [];
    ytContainer.innerHTML = '';
    channels.forEach(ch => {
        ytContainer.innerHTML += `
            <a href="${ch.url}" target="_blank" class="yt-card" rel="noopener noreferrer">
                <div class="yt-icon"><i class="fab fa-youtube"></i></div>
                <div class="yt-info">
                    <strong>${ch.name}</strong>
                    <span>${ch.desc}</span>
                </div>
                <i class="fas fa-external-link-alt yt-link-icon"></i>
            </a>`;
    });
}

function initAptitudePage() {
    if (!document.getElementById('aptitudeContent')) return;
    loadAptitudeQuestions('quantitative');
}

function loadAptitudeQuestions(category) {
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.toggle('active', t.dataset.cat === category));
    const container = document.getElementById('questionsList');
    container.innerHTML = '<p style="text-align:center;color:var(--text-muted)">Loading questions...</p>';

    const questions = (typeof APTITUDE_DATA !== 'undefined' ? APTITUDE_DATA[category] : null) || [];
    const total = questions.length;
    document.getElementById('totalCount').textContent = `${total} Questions Available`;
    renderAptitudeQuestions(questions, total, container);
    renderYouTubeChannels(category);
}

function checkAnswer(btn, qi, oi, correct) {
    const card = document.getElementById(`q${qi}`);
    if (!card || card.dataset.answered) return;
    card.dataset.answered = 'true';

    const buttons = card.querySelectorAll('.option-btn');
    buttons.forEach((b, i) => {
        b.disabled = true;
        if (i === correct) b.classList.add('correct');
        else if (i === oi && oi !== correct) b.classList.add('wrong');
    });

    const expEl = document.getElementById(`exp${qi}`);
    if (expEl) expEl.classList.add('visible');
    window.aptitudeState.answered++;
    if (oi === correct) window.aptitudeState.correct++;

    if (window.aptitudeState.answered === window.aptitudeState.total) {
        const summary = document.getElementById('scoreSummary');
        if (summary) {
            summary.classList.add('visible');
            const pct = Math.round((window.aptitudeState.correct / window.aptitudeState.total) * 100);
            document.getElementById('aptitudeScore').textContent = `${window.aptitudeState.correct}/${window.aptitudeState.total} (${pct}%)`;
        }
    }
}
document.addEventListener('DOMContentLoaded', initAptitudePage);

// ─── Chatbot Page (FULLY CLIENT-SIDE) ────────────────────────────
function initChatbot() {
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    if (!chatMessages) return;

    function addMessage(text, type) {
        const msg = document.createElement('div');
        msg.className = `chat-msg ${type}`;
        msg.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function sendMessage(text) {
        if (!text.trim()) return;
        addMessage(text, 'user');
        chatInput.value = '';

        // Client-side chatbot response — no server needed
        const response = getChatbotResponse(text);
        setTimeout(() => addMessage(response, 'bot'), 500);
    }

    if (chatSend) chatSend.addEventListener('click', () => sendMessage(chatInput.value));
    if (chatInput) chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(chatInput.value); });

    window.sendQuickPrompt = text => sendMessage(text);

    // Welcome message
    setTimeout(() => addMessage("Hello! 👋 I'm your SmartHire AI assistant. I can help you with resume tips, interview preparation, career guidance, and more. How can I help you today?", 'bot'), 500);
}
document.addEventListener('DOMContentLoaded', initChatbot);

// ─── HR Profiles Page (LOCAL DATA) ───────────────────────────────
const HR_PROFILES = [
    { name: 'Priya Sharma', company: 'Google', role: 'Senior Technical Recruiter', linkedin: 'https://linkedin.com/in/', image: 'https://ui-avatars.com/api/?name=Priya+Sharma&size=150&background=4285F4&color=fff&bold=true', tips: 'Focus on data structures and system design for Google interviews.' },
    { name: 'Rahul Verma', company: 'Microsoft', role: 'Campus Recruitment Lead', linkedin: 'https://linkedin.com/in/', image: 'https://ui-avatars.com/api/?name=Rahul+Verma&size=150&background=00A4EF&color=fff&bold=true', tips: 'Microsoft looks for growth mindset and problem-solving ability.' },
    { name: 'Ananya Patel', company: 'Amazon', role: 'University Recruiter', linkedin: 'https://linkedin.com/in/', image: 'https://ui-avatars.com/api/?name=Ananya+Patel&size=150&background=FF9900&color=fff&bold=true', tips: 'Amazon values Leadership Principles. Prepare STAR format answers.' },
    { name: 'Vikram Singh', company: 'Meta', role: 'Technical Recruiter', linkedin: 'https://linkedin.com/in/', image: 'https://ui-avatars.com/api/?name=Vikram+Singh&size=150&background=1877F2&color=fff&bold=true', tips: 'Meta focuses on coding efficiency and scalable system design.' },
    { name: 'Sneha Reddy', company: 'Flipkart', role: 'HR Manager - Campus', linkedin: 'https://linkedin.com/in/', image: 'https://ui-avatars.com/api/?name=Sneha+Reddy&size=150&background=F7D240&color=2874A6&bold=true', tips: 'Flipkart looks for strong DSA skills and e-commerce system knowledge.' },
    { name: 'Arjun Nair', company: 'TCS', role: 'Head of Talent Acquisition', linkedin: 'https://linkedin.com/in/', image: 'https://ui-avatars.com/api/?name=Arjun+Nair&size=150&background=0056A2&color=fff&bold=true', tips: 'TCS conducts NQT test. Practice aptitude, coding, and email writing.' },
    { name: 'Kavya Iyer', company: 'Infosys', role: 'Campus Connect Manager', linkedin: 'https://linkedin.com/in/', image: 'https://ui-avatars.com/api/?name=Kavya+Iyer&size=150&background=007CC3&color=fff&bold=true', tips: 'Infosys InfyTQ platform is key. Focus on Java, Python, DBMS.' },
    { name: 'Deepak Kumar', company: 'Wipro', role: 'Recruitment Specialist', linkedin: 'https://linkedin.com/in/', image: 'https://ui-avatars.com/api/?name=Deepak+Kumar&size=150&background=4B2D87&color=fff&bold=true', tips: 'Wipro NLTH focuses on aptitude, coding, and written communication.' }
];

function renderHRProfiles(profiles, grid) {
    grid.innerHTML = '';
    profiles.forEach(p => {
        grid.innerHTML += `
            <div class="hr-card">
                <div class="hr-avatar"><img src="${p.image}" alt="${p.name}"></div>
                <h3>${p.name}</h3>
                <div class="hr-company">${p.company}</div>
                <div class="hr-role">${p.role}</div>
                <div class="hr-tips">"${p.tips}"</div>
                <a href="${p.linkedin}" target="_blank" class="hr-linkedin"><i class="fab fa-linkedin"></i> Connect on LinkedIn</a>
            </div>`;
    });
}

function initHRProfiles() {
    const grid = document.getElementById('hrGrid');
    if (!grid) return;
    // Directly use local data — no server needed
    renderHRProfiles(HR_PROFILES, grid);
}
document.addEventListener('DOMContentLoaded', initHRProfiles);
