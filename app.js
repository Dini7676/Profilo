/* ============================================================
   DINESH NAIK N — Portfolio JavaScript
   Interactive logic, AI tools, animations, and navigation
   ============================================================ */

// ============================================================
// NAVIGATION
// ============================================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('navHamburger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('a');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active section highlighting
  const sections = document.querySelectorAll('.section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const activeLink = navLinks.querySelector(`a[data-section="${entry.target.id}"]`);
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    { rootMargin: '-20% 0px -60% 0px' }
  );
  sections.forEach(s => observer.observe(s));
})();

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// HERO — Typing Animation
// ============================================================
(function initTypingEffect() {
  const phrases = [
    'Real-Time ML Systems',
    'Production AI Pipelines',
    'Deep Learning Models',
    'Fraud Detection Systems',
    'Computer Vision Solutions'
  ];
  const typedEl = document.getElementById('typedText');
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 1000);
})();

// ============================================================
// HERO — Counter Animation
// ============================================================
(function initCounters() {
  const metrics = document.querySelectorAll('.hero-metric-value[data-count]');

  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '%';
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(eased * target);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // Start counters when hero is visible
  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          metrics.forEach(m => animateCount(m));
          heroObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  heroObserver.observe(document.getElementById('hero'));
})();

// ============================================================
// SCROLL ANIMATIONS
// ============================================================
(function initScrollAnimations() {
  const animateElements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  animateElements.forEach(el => observer.observe(el));
})();

// ============================================================
// SKILL BARS ANIMATION
// ============================================================
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar[data-width]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          bar.style.width = bar.getAttribute('data-width') + '%';
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => {
    bar.style.width = '0%';
    observer.observe(bar);
  });
})();

// ============================================================
// AI TOOLS — Tab Switching
// ============================================================
(function initAITabs() {
  const tabs = document.querySelectorAll('.ai-tab');
  const panels = document.querySelectorAll('.ai-tool-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tool = tab.getAttribute('data-tool');

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      panels.forEach(p => p.classList.remove('active'));
      document.getElementById(`panel-${tool}`).classList.add('active');
    });
  });
})();

// ============================================================
// AI TOOLS — Data Templates
// ============================================================
const AI_DATA = {

  // --- COVER LETTERS ---
  coverLetters: {
    'Deloitte': {
      'Data Scientist': `Dear Hiring Manager,

I am writing to express my strong interest in the Data Scientist position at Deloitte. As a current M.Sc. Data Science student with hands-on experience building production ML systems, I am particularly drawn to Deloitte's commitment to leveraging advanced analytics to drive business transformation.

My most relevant experience aligns directly with Deloitte's work:

▸ REAL-TIME FRAUD DETECTION: I built a UPI fraud detection system achieving 94% accuracy with a 0.92 F1-score. I engineered 15+ behavioral features, handled severe class imbalance (0.5% fraud rate) using SMOTE, and deployed a 4-model ensemble (LR, Random Forest, CNN, Combined) via Flask REST API. This mirrors the kind of financial analytics Deloitte delivers to banking clients.

▸ PRODUCTION ML DEPLOYMENT: My exam proctoring system uses YOLOv5 for real-time object detection (<100ms latency) supporting 1000+ concurrent users. I handled the full lifecycle — from model training through database optimization to deployment documentation. This demonstrates the end-to-end delivery capability Deloitte values.

▸ CERTIFICATIONS: My Deloitte Technology Analyst certification demonstrates my alignment with your organization's frameworks and methodologies.

I bring a rare combination of ML expertise, full-stack development skills, and production deployment experience that allows me to bridge the gap between data science research and client-facing solutions.

I would welcome the opportunity to discuss how my skills can contribute to Deloitte's analytics practice.

Best regards,
Dinesh Naik N
dineshnaikdn839@gmail.com | +91 7259889576`,

      'default': `Dear Hiring Manager,

I am writing to express my keen interest in joining Deloitte. As an M.Sc. Data Science student with production ML experience — including a 94% accuracy fraud detection system and a real-time YOLOv5-powered proctoring platform — I bring the technical depth and deployment maturity that Deloitte's analytics practice demands.

My Deloitte Technology Analyst certification further demonstrates my commitment to your organization's methodologies. I have experience bridging ML research and production: engineering 15+ features, handling class imbalance with SMOTE, optimizing database performance, and deploying REST APIs serving 1000+ concurrent users.

I would welcome the opportunity to discuss how my skills can contribute to your team.

Best regards,
Dinesh Naik N
dineshnaikdn839@gmail.com | +91 7259889576`
    },

    'TCS': {
      'default': `Dear Hiring Manager,

I am writing to apply for an opportunity at TCS (Tata Consultancy Services). As an M.Sc. Data Science student with strong full-stack ML capabilities, I am excited about TCS's leadership in digital transformation and AI-driven solutions for global enterprises.

KEY QUALIFICATIONS:

▸ ML SYSTEMS: Built a fraud detection system (94% accuracy, 0.92 F1-score, 0.96 ROC-AUC) with a 4-model ensemble deployed as a Flask REST API — demonstrating the production-grade solutions TCS delivers to clients worldwide.

▸ COMPUTER VISION: Developed a YOLOv5-powered proctoring system with <100ms latency supporting 1000+ concurrent users — showcasing my ability to deploy deep learning at scale.

▸ FULL-STACK SKILLS: Backend (Django, Flask), Frontend (HTML/CSS/JS), Databases (SQLite, MySQL, SQLAlchemy) — I can contribute across the technology stack from Day 1.

▸ CERTIFICATIONS: Deloitte Technology Analyst, IBM Data Science Professional, IBM ML with Python — industry-recognized credentials validating my expertise.

TCS's scale and diversity of client engagements present the ideal environment for me to apply my ML skills while growing as an engineer. I am eager to contribute to TCS's AI & Data Science practice.

Best regards,
Dinesh Naik N
dineshnaikdn839@gmail.com | +91 7259889576`
    },

    'Microsoft': {
      'default': `Dear Hiring Manager,

I am excited to apply for an opportunity at Microsoft. As a Data Scientist with production ML experience, I am deeply inspired by Microsoft's mission to empower every person and organization through intelligent technology.

WHAT I BRING TO MICROSOFT:

▸ PRODUCTION ML AT SCALE: My exam proctoring system handles 1000+ concurrent users with YOLOv5 real-time detection at <100ms latency. I understand the challenges of deploying ML models that serve real users — the performance optimization, database tuning, and reliability engineering that Microsoft Azure AI prioritizes.

▸ ADVANCED ML ENGINEERING: My fraud detection system demonstrates sophisticated modeling: 4-model ensemble, SMOTE for class imbalance, 15+ engineered features, achieving 94% accuracy with 0.96 ROC-AUC. I focus not just on accuracy, but on the right evaluation metrics for the business context.

▸ END-TO-END CAPABILITY: From EDA through feature engineering, model training, REST API deployment, to frontend dashboards — I deliver complete solutions, not just notebooks. This full-stack thinking aligns with Microsoft's product engineering culture.

▸ GROWTH MINDSET: With 4 industry certifications (Deloitte, IBM) and an M.Sc. in progress, I embody the continuous learning that Microsoft champions.

I would be honored to contribute to Microsoft's AI initiatives and grow alongside world-class engineers.

Best regards,
Dinesh Naik N
dineshnaikdn839@gmail.com | +91 7259889576`
    },

    'Infosys': {
      'default': `Dear Hiring Manager,

I am writing to express my interest in joining Infosys. With a strong foundation in data science and production ML, I am excited about Infosys's leadership in AI-first digital services and the opportunity to apply my skills at enterprise scale.

RELEVANT EXPERIENCE:

▸ Built a real-time fraud detection system (94% accuracy, 0.96 ROC-AUC) using ensemble ML — demonstrating the analytics capabilities Infosys delivers to BFSI clients.

▸ Developed a YOLOv5-powered proctoring platform supporting 1000+ users with <100ms latency — showcasing production deployment skills.

▸ Full-stack proficiency: Python, Django, Flask, TensorFlow, Scikit-learn, SQL — ready to contribute across Infosys's technology stack from Day 1.

▸ Industry-certified: Deloitte Technology Analyst, IBM Data Science Professional, IBM ML with Python.

I am eager to contribute to Infosys's AI practice and grow within your world-class engineering culture.

Best regards,
Dinesh Naik N
dineshnaikdn839@gmail.com | +91 7259889576`
    },

    'default': {
      'default': `Dear Hiring Manager,

I am writing to express my enthusiasm for joining your team. As an M.Sc. Data Science student with demonstrated ability to build and deploy production ML systems, I bring a unique combination of technical depth and practical delivery experience.

HIGHLIGHTS:

▸ FRAUD DETECTION SYSTEM: 94% accuracy, 0.92 F1-score, 0.96 ROC-AUC — a 4-model ensemble (LR, Random Forest, CNN, Combined) deployed via Flask REST API with real-time scoring and role-based dashboards.

▸ EXAM PROCTORING PLATFORM: YOLOv5 real-time object detection (<100ms latency), 1000+ concurrent users, progressive warning system, automated scoring — a complete production system.

▸ FULL-STACK ML: I don't just train models — I deploy them. Backend (Django, Flask), frontend (HTML/CSS/JS), databases (SQL, SQLAlchemy), and ML (TensorFlow, Scikit-learn, YOLOv5).

▸ CERTIFIED: Deloitte Technology Analyst, IBM Data Science Professional, IBM ML with Python, Python for DS Bootcamp.

I would welcome the opportunity to discuss how my production ML experience can add value to your team.

Best regards,
Dinesh Naik N
dineshnaikdn839@gmail.com | +91 7259889576`
    }
  },

  // --- INTERVIEW ANSWERS ---
  interviewAnswers: {
    behavioral: [
      {
        q: "Tell me about yourself.",
        a: `I'm Dinesh Naik N, an M.Sc. Data Science student specializing in building production ML systems — not just training models, but deploying them.

▸ SITUATION: I wanted to go beyond academic ML and build real systems that serve users.

▸ TASK: I took on two flagship projects that required end-to-end development — from data to deployment.

▸ ACTION: For fraud detection, I engineered 15+ features, trained a 4-model ensemble, handled class imbalance with SMOTE, and deployed via Flask REST API. For exam proctoring, I integrated YOLOv5 for real-time detection at <100ms latency, supporting 1000+ concurrent users.

▸ RESULT: 94% fraud detection accuracy (0.96 ROC-AUC), 95% proctoring detection accuracy. Both systems are production-ready with deployment documentation.

What sets me apart: I'm one of the few entry-level candidates who can go from a data problem to a deployed production system — handling ML, backend, frontend, and databases.`
      },
      {
        q: "What's your biggest strength?",
        a: `My biggest strength is end-to-end system building.

▸ SITUATION: In both projects, I noticed that most ML work stops at notebooks.

▸ TASK: I challenged myself to build complete, deployable systems.

▸ ACTION: For each project, I handled the full pipeline: data processing, feature engineering, model training, backend API development, frontend dashboards, database optimization, and deployment documentation. I learned Django, Flask, SQLAlchemy, and JavaScript alongside my ML skills.

▸ RESULT: Two production-ready systems — fraud detection with REST API and real-time scoring, proctoring with YOLOv5 integration and concurrent user support. This rare ML + full-stack combination means I can contribute value from Day 1 without needing separate teams for deployment.`
      },
      {
        q: "Describe a challenge you overcame.",
        a: `The biggest challenge was YOLOv5 latency in my proctoring system.

▸ SITUATION: Initial YOLOv5 detection took 500ms per frame — making the exam interface unusably sluggish.

▸ TASK: I needed to reduce latency to under 100ms while maintaining 95% detection accuracy.

▸ ACTION: I implemented three optimizations:
  1. Model pruning & quantization — reduced model size by 40%
  2. Frame sampling — processed every 3rd frame instead of every frame
  3. Async processing — detection ran in background without blocking the UI

▸ RESULT: Latency dropped from 500ms to <100ms — a 5x improvement — while maintaining 95% accuracy. Key lesson: In production ML, performance is as important as accuracy. A 99% accurate model that's too slow is worthless.`
      },
      {
        q: "Tell me about a time you worked with a team.",
        a: `▸ SITUATION: While building the proctoring system, I collaborated closely with my academic advisor and two peers who were testing different components.

▸ TASK: We needed to integrate the YOLOv5 detection module with the Django web framework and the exam management system — each person working on different parts.

▸ ACTION: I took ownership of system architecture, defined clear API contracts between modules, set up Git branching for parallel development, and conducted code reviews. When a critical bug emerged (HTML form field names didn't match Django view parsing, causing incorrect exam scoring), I debugged it by tracing the data flow across modules.

▸ RESULT: We delivered a production-ready system. The bug fix alone saved the scoring accuracy for 1000+ test-takers. I learned that clear interfaces and communication are as important as code quality.`
      }
    ],

    'technical-ml': [
      {
        q: "Explain your fraud detection model architecture.",
        a: `My fraud detection uses a 4-model ensemble approach:

▸ MODEL ARCHITECTURE:
  1. Logistic Regression (baseline) — interpretable, establishes benchmark
  2. Random Forest — captures feature interactions, handles non-linearity
  3. CNN (TensorFlow) — learns complex non-linear patterns from transaction sequences
  4. Ensemble (weighted voting) — combines all three for robust predictions

▸ FEATURE ENGINEERING (15+ features):
  - Transaction velocity (frequency per hour/day)
  - Amount deviation from user's historical mean
  - Time-of-day risk scoring
  - Merchant category risk profiling
  - Device/location change frequency
  - Transaction amount percentile within user history

▸ CLASS IMBALANCE HANDLING:
  - Dataset: only 0.5% fraud — severe imbalance
  - Solution: SMOTE (Synthetic Minority Over-sampling Technique)
  - Also used stratified K-fold cross-validation to ensure balanced splits

▸ RESULTS:
  - Accuracy: 94% | F1: 0.92 | Precision: 0.91 | Recall: 0.93 | ROC-AUC: 0.96
  - Precision (0.91) = low false alarms (only 9% of flagged transactions are legitimate)
  - Recall (0.93) = catches 93% of actual fraud

▸ WHY THIS MATTERS: I chose F1-score over accuracy because in fraud detection, false positives (annoying customers) and false negatives (financial loss) have different costs.`
      },
      {
        q: "How does YOLOv5 work in your proctoring system?",
        a: `YOLOv5 (You Only Look Once, version 5) is a single-shot object detection model.

▸ HOW IT WORKS:
  - Input: Video frames from student's webcam
  - Process: Single neural network pass divides image into grid cells
  - Each cell predicts bounding boxes + class probabilities simultaneously
  - Output: Detected objects with labels and confidence scores

▸ MY IMPLEMENTATION:
  - Trained to detect: phones, books, additional persons, external screens
  - Used pre-trained weights + transfer learning on custom exam environment data
  - Optimizations: model pruning, quantization, frame sampling (every 3rd frame)
  - Async processing so detection doesn't block the exam UI

▸ PROGRESSIVE WARNING SYSTEM:
  - 1st detection: Warning notification to student
  - 2nd detection: Video segment flagged for instructor review
  - 3rd detection: Exam auto-terminated, marked for review

▸ PERFORMANCE:
  - Detection accuracy: 95%
  - Latency: <100ms per frame (after optimization from 500ms)
  - Concurrent support: 1000+ simultaneous test-takers

▸ KEY TRADE-OFF: YOLOv5 trades some accuracy vs. two-stage detectors (like Faster R-CNN) for dramatically better speed — critical for real-time proctoring.`
      }
    ],

    'system-design': [
      {
        q: "How would you scale your fraud detection system?",
        a: `▸ CURRENT STATE: Flask REST API, SQLite, single-server deployment

▸ SCALING STRATEGY:

1. DATABASE TIER:
   - Migrate SQLite → PostgreSQL (concurrent writes, ACID compliance)
   - Add Redis for caching frequently accessed user profiles
   - Implement database sharding by user_id for horizontal scaling

2. APPLICATION TIER:
   - Containerize with Docker
   - Deploy behind load balancer (Nginx/AWS ALB)
   - Auto-scaling group based on request volume
   - Separate read/write endpoints

3. ML SERVING:
   - Move model to TensorFlow Serving or Triton Inference Server
   - Model versioning with A/B testing capability
   - Feature store (Feast) for consistent feature computation
   - Batch predictions for low-risk transactions, real-time for high-risk

4. MONITORING:
   - Model drift detection (compare prediction distributions over time)
   - Data quality checks on incoming features
   - Latency/throughput dashboards (Grafana)
   - Alert system for accuracy degradation

5. ARCHITECTURE:
   Transaction → API Gateway → Feature Extraction → Model Serving → Decision Engine → Response
                                                                   ↓
                                                           Monitoring & Logging

▸ ESTIMATED IMPACT: Could handle 10,000+ TPS vs. current hundreds.`
      }
    ],

    'project-specific': [
      {
        q: "Walk me through a production bug you fixed.",
        a: `▸ THE BUG: Exam scores were being recorded incorrectly — some students received 0 marks despite answering questions correctly.

▸ DISCOVERY: During testing with sample data, I noticed the score field in the database was always 0 for certain exam types.

▸ ROOT CAUSE ANALYSIS:
  - The HTML form used field name "exam_score"
  - The Django view was parsing "score" from request.POST
  - Mismatch: request.POST.get('score') returned None → defaulted to 0
  - This only affected a specific exam creation flow, not the main one

▸ FIX:
  - Standardized field names across all HTML forms and Django views
  - Added form validation layer to catch mismatches
  - Created unit tests for form submission → database storage pipeline
  - Added logging to track field name resolution

▸ PREVENTION:
  - Implemented Django Forms (instead of raw request.POST parsing)
  - Added end-to-end integration tests for all exam workflows
  - Created a naming convention document for the team

▸ LESSON: This bug taught me the importance of:
  1. Contract-based interfaces between frontend and backend
  2. Integration testing beyond unit tests
  3. Defensive programming (never trust user input naming)

This is exactly the kind of real-world debugging that distinguishes production engineers from academic ML practitioners.`
      }
    ]
  },

  // --- RESUME TIPS ---
  resumeTips: {
    'data-scientist': {
      title: 'Data Scientist Resume Optimization',
      tips: `📄 RESUME OPTIMIZATION — DATA SCIENTIST ROLE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 HEADLINE SUGGESTION:
"Data Scientist | ML Engineer | Production ML Systems | 94% Accuracy Fraud Detection"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 SKILLS TO EMPHASIZE (Top Section):
• Python (Pandas, NumPy, Scikit-learn, TensorFlow)
• Machine Learning (Classification, Regression, Ensemble Methods)
• Deep Learning (CNN, YOLOv5, Computer Vision)
• Statistical Analysis (Hypothesis Testing, Feature Engineering)
• Data Visualization (Matplotlib, Seaborn, Power BI)
• SQL & Database Design (SQLite, MySQL, SQLAlchemy)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🏆 PROJECT ORDERING (Lead with Fraud Detection):
1. UPI Fraud Detection — emphasize ML pipeline, metrics (94%, 0.92 F1, 0.96 AUC)
2. Exam Proctoring — emphasize YOLOv5, scale (1000+ users), real-time

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔑 KEYWORDS TO INCLUDE (ATS Optimization):
Machine Learning, Deep Learning, NLP, Computer Vision, Feature Engineering,
Model Evaluation, A/B Testing, Data Pipeline, EDA, Statistical Modeling,
Python, TensorFlow, Scikit-learn, Pandas, SQL, Classification, Regression,
Ensemble Methods, SMOTE, Cross-Validation, ROC-AUC, F1-Score, Production ML

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 BULLET POINT FORMULA:
Action Verb + Technical Detail + Quantified Result

EXAMPLES:
✓ "Engineered 15+ behavioral features from UPI transaction data, improving fraud detection F1-score from 0.78 to 0.92"
✓ "Deployed ensemble ML model (LR, RF, CNN) achieving 94% accuracy and 0.96 ROC-AUC on 100K+ transactions"
✓ "Reduced YOLOv5 inference latency from 500ms to <100ms through model pruning, quantization, and async processing"
✗ "Trained machine learning models" (too vague)
✗ "Used Python for data analysis" (no impact shown)`
    },

    'ml-engineer': {
      title: 'ML Engineer Resume Optimization',
      tips: `📄 RESUME OPTIMIZATION — ML ENGINEER ROLE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 HEADLINE SUGGESTION:
"ML Engineer | Real-Time ML Systems | YOLOv5 | Production Deployment | <100ms Latency"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 SKILLS TO EMPHASIZE (Top Section):
• ML Frameworks (TensorFlow, Scikit-learn, YOLOv5)
• Model Deployment (Flask REST APIs, Real-time Serving)
• Performance Optimization (Pruning, Quantization, Latency Tuning)
• Backend Development (Django, Flask, Python)
• Database Engineering (SQL, SQLAlchemy, Indexing, Connection Pooling)
• DevOps (Git, Docker, Linux)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🏆 PROJECT ORDERING (Lead with Proctoring):
1. Exam Proctoring — emphasize YOLOv5 deployment, optimization, scale
2. Fraud Detection — emphasize ensemble architecture, API deployment

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔑 KEYWORDS TO INCLUDE (ATS Optimization):
Model Deployment, ML Pipeline, Real-Time Inference, Model Optimization,
REST API, Microservices, Docker, CI/CD, Model Monitoring, A/B Testing,
TensorFlow Serving, Feature Store, Data Pipeline, ETL, Production ML,
Latency Optimization, Scalability, Distributed Systems, Object Detection

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 KEY BULLET POINTS:
✓ "Optimized YOLOv5 inference pipeline achieving <100ms latency (5x improvement) through model pruning, quantization, and frame sampling"
✓ "Architected Flask REST API for real-time fraud scoring, handling 1000+ concurrent requests with SQLAlchemy connection pooling"
✓ "Built progressive ML warning system: detection → warning → flag → terminate, serving 1000+ concurrent exam sessions"`
    },

    'data-analyst': {
      title: 'Data Analyst Resume Optimization',
      tips: `📄 RESUME OPTIMIZATION — DATA ANALYST ROLE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 HEADLINE SUGGESTION:
"Data Analyst | Python & SQL Expert | Business Intelligence | Statistical Analysis"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 SKILLS TO EMPHASIZE (Top Section):
• Data Analysis (Python, Pandas, NumPy)
• Visualization (Matplotlib, Seaborn, Power BI)
• SQL (MySQL, SQLite, Complex Queries, Joins)
• Statistics (Hypothesis Testing, Regression Analysis)
• Business Intelligence (Dashboards, KPI Tracking, Excel)
• Data Cleaning & ETL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🏆 PROJECT REFRAMING (Analytics Focus):
1. Fraud Detection — emphasize EDA, feature engineering, business impact (INR 5+ Cr savings)
2. Proctoring — emphasize data-driven dashboards, reporting, role-based analytics

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 KEY BULLET POINTS:
✓ "Conducted exploratory data analysis on 100K+ UPI transactions, identifying 15 behavioral patterns predictive of fraud"
✓ "Designed role-based analytics dashboards (Admin, Merchant, User) providing real-time fraud risk visibility"
✓ "Quantified business impact: ML model prevents estimated INR 5+ Cr in annual fraud losses"`
    },

    'full-stack': {
      title: 'Full Stack Developer Resume Optimization',
      tips: `📄 RESUME OPTIMIZATION — FULL STACK DEVELOPER ROLE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 HEADLINE SUGGESTION:
"Full Stack Developer | Python/Django/Flask | ML Integration | Scalable Web Apps"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 SKILLS TO EMPHASIZE (Top Section):
• Backend (Python, Django, Flask, REST APIs)
• Frontend (HTML5, CSS3, JavaScript, Responsive Design)
• Databases (MySQL, SQLite, SQLAlchemy ORM, Query Optimization)
• API Design (RESTful services, Authentication, Rate Limiting)
• DevOps (Git, Docker, Linux, Deployment)
• ML Integration (TensorFlow, Scikit-learn — unique differentiator!)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🏆 PROJECT ORDERING:
1. Exam Proctoring — emphasize Django architecture, 3-tier roles, concurrent users
2. Fraud Detection — emphasize Flask API, database design, dashboards

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 KEY BULLET POINTS:
✓ "Built Django web application with 3-tier role system (Admin/Teacher/Student), supporting 1000+ concurrent users"
✓ "Developed RESTful Flask API for real-time ML inference with SQLAlchemy ORM and connection pooling"
✓ "Integrated YOLOv5 deep learning model into web application with async processing for seamless UX"
✓ "Debugged critical production bug (form field mismatch) — standardized frontend-backend contracts"`
    }
  },

  // --- JOB MATCH KEYWORDS ---
  mySkills: [
    'python', 'machine learning', 'ml', 'deep learning', 'data science',
    'tensorflow', 'keras', 'scikit-learn', 'sklearn', 'pandas', 'numpy',
    'matplotlib', 'seaborn', 'sql', 'sqlite', 'mysql', 'sqlalchemy',
    'django', 'flask', 'rest api', 'html', 'css', 'javascript',
    'yolov5', 'yolo', 'computer vision', 'object detection', 'cnn',
    'classification', 'regression', 'random forest', 'ensemble',
    'feature engineering', 'eda', 'data analysis', 'data visualization',
    'nlp', 'power bi', 'excel', 'git', 'github', 'docker', 'linux',
    'aws', 'cloud', 'r', 'hadoop', 'big data', 'statistics',
    'data cleaning', 'data processing', 'model deployment',
    'api development', 'database', 'orm', 'web development',
    'agile', 'scrum', 'problem solving', 'communication'
  ],

  relatedSkills: {
    'pytorch': 'TensorFlow (similar DL framework)',
    'spark': 'Hadoop/Big Data (related ecosystem)',
    'gcp': 'AWS (similar cloud platform)',
    'azure': 'AWS (similar cloud platform)',
    'kubernetes': 'Docker (container foundation)',
    'airflow': 'Pipeline orchestration (can learn quickly)',
    'dbt': 'Data pipeline tools (can learn quickly)',
    'tableau': 'Power BI (similar BI tool)',
    'java': 'Python (strong in alternative language)',
    'scala': 'Python (strong in alternative language)',
    'go': 'Python (strong in alternative language)',
    'react': 'JavaScript/HTML/CSS (frontend foundation)',
    'typescript': 'JavaScript (superset - can learn quickly)',
    'node': 'Flask/Django (similar backend role)',
    'mongodb': 'SQL databases (similar DB experience)',
    'postgresql': 'MySQL/SQLite (similar SQL databases)',
    'redis': 'Database caching (can learn quickly)',
    'kafka': 'Real-time data processing (can learn quickly)',
    'mlflow': 'Model deployment experience (can learn quickly)',
    'fastapi': 'Flask (similar Python web framework)'
  }
};

// ============================================================
// AI TOOLS — Generation Functions
// ============================================================

function simulateDelay(callback) {
  const btn = event.target.closest('.ai-generate-btn');
  const origHTML = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<div class="spinner"></div> Generating...';

  setTimeout(() => {
    callback();
    btn.disabled = false;
    btn.innerHTML = origHTML;
  }, 800 + Math.random() * 700);
}

function generateCoverLetter() {
  const company = document.getElementById('cl-company').value;
  const role = document.getElementById('cl-role').value || 'Data Scientist';

  if (!company) {
    alert('Please select a company.');
    return;
  }

  simulateDelay(() => {
    const companyData = AI_DATA.coverLetters[company] || AI_DATA.coverLetters['default'];
    const letter = companyData[role] || companyData['default'];

    const output = document.getElementById('output-cover-letter');
    document.getElementById('content-cover-letter').textContent = letter;
    output.classList.add('visible');
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function generateInterview() {
  const category = document.getElementById('iv-category').value;

  if (!category) {
    alert('Please select a question category.');
    return;
  }

  simulateDelay(() => {
    const questions = AI_DATA.interviewAnswers[category];
    if (!questions || questions.length === 0) return;

    let content = '';
    questions.forEach((item, i) => {
      content += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
      content += `❓ QUESTION ${i + 1}: ${item.q}\n`;
      content += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
      content += item.a;
      content += '\n\n';
    });

    const output = document.getElementById('output-interview');
    document.getElementById('content-interview').textContent = content;
    output.classList.add('visible');
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function generateResume() {
  const role = document.getElementById('rs-role').value;

  if (!role) {
    alert('Please select a role type.');
    return;
  }

  simulateDelay(() => {
    const data = AI_DATA.resumeTips[role];
    if (!data) return;

    const output = document.getElementById('output-resume');
    document.getElementById('content-resume').textContent = data.tips;
    output.classList.add('visible');
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function generateJobMatch() {
  const jd = document.getElementById('jm-description').value.trim();

  if (!jd || jd.length < 50) {
    alert('Please paste a complete job description (at least 50 characters).');
    return;
  }

  simulateDelay(() => {
    const jdLower = jd.toLowerCase();
    const words = jdLower.split(/\W+/);

    // Find matching skills
    const matched = [];
    const matchedSet = new Set();
    AI_DATA.mySkills.forEach(skill => {
      if (jdLower.includes(skill) && !matchedSet.has(skill)) {
        matched.push(skill);
        matchedSet.add(skill);
      }
    });

    // Find gaps
    const gaps = [];
    const gapSuggestions = [];
    Object.keys(AI_DATA.relatedSkills).forEach(keyword => {
      if (jdLower.includes(keyword) && !matchedSet.has(keyword)) {
        gaps.push(keyword);
        gapSuggestions.push(`${keyword} → You have: ${AI_DATA.relatedSkills[keyword]}`);
      }
    });

    // Calculate score
    const totalKeywords = matched.length + gaps.length;
    const score = totalKeywords > 0
      ? Math.min(95, Math.round((matched.length / totalKeywords) * 100) + Math.round(gaps.length * 2))
      : 75; // default reasonable score

    const adjustedScore = Math.max(60, Math.min(95, score));

    // Build output
    let content = '';
    content += `\n`;
    content += `    ╔══════════════════════════════╗\n`;
    content += `    ║     MATCH SCORE: ${adjustedScore}%        ║\n`;
    content += `    ╚══════════════════════════════╝\n\n`;

    content += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    content += `✅ MATCHING SKILLS (${matched.length} found)\n`;
    content += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    if (matched.length > 0) {
      matched.forEach(s => { content += `  ✓ ${s.charAt(0).toUpperCase() + s.slice(1)}\n`; });
    } else {
      content += `  (Paste a more detailed JD for better analysis)\n`;
    }

    content += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    content += `⚠️ SKILL GAPS (${gaps.length} found)\n`;
    content += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    if (gapSuggestions.length > 0) {
      gapSuggestions.forEach(s => { content += `  △ ${s}\n`; });
    } else {
      content += `  No significant gaps detected! Strong match.\n`;
    }

    content += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    content += `💡 RECOMMENDATIONS\n`;
    content += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;

    if (adjustedScore >= 80) {
      content += `  🟢 STRONG MATCH — Apply with confidence!\n`;
      content += `  • Emphasize your production ML deployment experience\n`;
      content += `  • Lead with quantified results (94% accuracy, 0.92 F1)\n`;
      content += `  • Highlight end-to-end system building capability\n`;
    } else if (adjustedScore >= 65) {
      content += `  🟡 GOOD MATCH — Apply with tailored resume\n`;
      content += `  • Customize resume to highlight matching skills above\n`;
      content += `  • Address gaps by emphasizing related experience\n`;
      content += `  • In cover letter, show eagerness to learn gap skills\n`;
    } else {
      content += `  🟠 PARTIAL MATCH — Consider applying if role excites you\n`;
      content += `  • Focus on transferable skills and learning ability\n`;
      content += `  • Emphasize your 4 certifications showing learning drive\n`;
      content += `  • Highlight production deployment as differentiator\n`;
    }

    content += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    content += `🎯 YOUR COMPETITIVE EDGE\n`;
    content += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    content += `  • Production ML (most candidates only have notebooks)\n`;
    content += `  • Full-stack capability (ML + Backend + Frontend + DB)\n`;
    content += `  • Real-time systems (<100ms latency, 1000+ users)\n`;
    content += `  • Quantified impact (94% accuracy, INR 5+ Cr saved)\n`;

    const output = document.getElementById('output-job-match');
    document.getElementById('content-job-match').textContent = content;
    output.classList.add('visible');
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// ============================================================
// COPY TO CLIPBOARD
// ============================================================
function copyOutput(outputId) {
  const content = document.querySelector(`#${outputId} .ai-output-content`).textContent;
  const btn = document.querySelector(`#${outputId} .ai-copy-btn`);

  navigator.clipboard.writeText(content).then(() => {
    btn.classList.add('copied');
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      Copied!
    `;

    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        Copy
      `;
    }, 2000);
  }).catch(() => {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = content;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    btn.classList.add('copied');
    btn.textContent = '✓ Copied!';
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = 'Copy';
    }, 2000);
  });
}

// ============================================================
// SMOOTH SCROLL for anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
