export const resumeData = {
  personal: {
    name: 'NILESH VERMA',
    title: 'B.Tech Information Technology Student',
    role: 'AI & Full Stack Developer (Next.js · Node.js · Express.js . FastAPI)',
    email: 'nileshverma0052@gmail.com',
    phone: '+91 9754512932',
    location: 'Bhopal, Madhya Pradesh, India',
    linkedin: 'https://linkedin.com/in/nilesh-verma-9845a3266',
    github: 'https://github.com/Nilesh6251',
    summary: 'B.Tech IT student building full-stack and AI applications with React, Next.js, Node.js, FastAPI, Python, MongoDB and SQL. Experienced with cloud deployment, Google Cloud Generative AI and AWS fundamentals. Seeking a software development internship focused on modern web and AI products.'
  },
  
  education: [
    {
      institution: 'Bansal Institute of Science & Technology, Bhopal, Madhya Pradesh, India',
      degree: 'B.Tech in Information Technology',
      score: 'CGPA: 6.8 / 10.0 (through Semester III)',
      year: 'Expected 2028',
      current: true
    },
    {
      institution: 'Authentic Public H.S. School, Puchama, Sehore, India',
      degree: 'M.P. Board (Class XII)',
      score: '80.05%',
      year: '2024'
    },
    {
      institution: 'Bright Career H. School, Chandbad, Sehore, India',
      degree: 'M.P. Board (Class X)',
      score: '72.40%',
      year: '2022'
    }
  ],

  technicalSkills: {
    languages: ['JavaScript', 'Python', 'C++', 'C'],
    frontend: ['Next.js', 'React.js', 'React Native', 'Tailwind CSS', 'HTML5', 'CSS3'],
    backend: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs','JWT Authentication'],
    cloud: ['AWS (Cloud Fundamentals Certified)', 'Google Cloud (GCP)', 'Firebase', 'CI/CD Pipelines'],
    databases: ['SQL', 'MongoDB'],
    tools: ['Git', 'GitHub', 'Postman', 'VS Code', 'Docker']
  },

  experience: [
    {
      role: 'Google Cloud Generative AI Virtual Internship',
      company: 'SmartBridge',
      period: '2025',
      technologies: ['Python', 'Vertex AI', 'BigQuery', 'Cloud Functions'],
      highlights: [
        'Built generative AI applications with Vertex AI on Google Cloud.',
        'Completed Skill Boost labs in prompt engineering and LLM fundamentals.',
        'Applied cloud deployment workflows to AI projects.'
      ]
    }
  ],

  certifications: [
    {
      title: 'Gen AI Academy Completion Certificate',
      issuer: 'Google',
      date: '2025',
      icon: 'fa-brain',
      subtitle: 'Generative AI learning credential',
      cardColor: 'border-[#a855f7]',
      textColor: 'text-[#a855f7]',
      badgeColor: 'border-[#a855f7] text-[#a855f7] bg-[#a855f7]/10'
    },
    {
      title: 'AWS Academy Graduate — AWS Academy Cloud Foundations',
      issuer: 'AWS Academy',
      date: '17 May 2025',
      icon: 'fa-aws',
      subtitle: 'Certificate of Completion · 20 course hours',
      cardColor: 'border-[#facc15]',
      textColor: 'text-[#facc15]',
      verificationUrl: 'https://www.credly.com/earner/earned/badge/1d62f4d8-19f7-43ac-b876-186e845b23f4',
      image: '/certificates/aws-academy-cloud-foundations.png',
      preview: true,
      previewLabel: 'VIEW CERTIFICATE',
      badgeColor: 'border-[#facc15] text-[#facc15] bg-[#facc15]/10'
    },
    {
      title: 'SQL (Basic) Certification',
      issuer: 'HackerRank',
      date: '19 December 2026',
      icon: 'fa-database',
      subtitle: 'HackerRank skill certification',
      cardColor: 'border-[#10b981]',
      textColor: 'text-[#10b981]',
      verificationUrl: 'https://www.hackerrank.com/certificates/7d271a2fba94',
      image: '/certificates/sql-basic-hackerrank.png',
      preview: true,
      previewLabel: 'VIEW CERTIFICATE',
      badgeColor: 'border-[#10b981] text-[#10b981] bg-[#10b981]/10'
    }
  ],

  achievements: [
    {
      title: '2× Hackathon Winner',
      org: 'Hackathon participation',
      desc: 'Participated in 8+ hackathons, earning two wins through innovative problem-solving, rapid prototyping, technical implementation and team collaboration.',
      highlight: true
    },
    {
      title: '4th position — Internal Smart India Hackathon (SIH) 2025',
      org: 'Bansal Institute of Science & Technology',
      desc: 'Earned 2nd Runner-Up for FasalSathi, an AI agriculture platform for crop disease detection and localized farmer guidance.'
    },
    {
      title: 'Google Cloud Skill Boost Badges',
      org: 'Google Cloud Training',
      desc: 'Earned verified Google Cloud badges in Generative AI, prompt engineering, LLMs and cloud architecture.'
    }
  ],

  projects: [
    {
      id: 1,
      cat: ['ai', 'mobile'],
      badge: 'HEALTHCARE AI · PERSONAL PROJECT',
      title: 'MediSync',
      github: 'https://github.com/Nilesh6251/medisync-main',
      sub: 'Intelligent Healthcare. Connected Care.',
      techStackText: 'React Native, Python, FastAPI, MongoDB, OCR, Generative AI, REST APIs',
      desc: 'AI healthcare platform connecting doctors, patients and caregivers with prescription OCR, medication reminders and AI Nurse app guidance.',
      techDeepDive: [
        { label: 'Multimodal OCR & Vision', detail: 'Google Gemini Vision 1.5 & OpenCV preprocessing pipeline extracts drug dosage, timing, and physician notes directly from handwritten and blurred prescription scans.' },
        { label: 'Voice AI & Escalation', detail: 'Groq-accelerated Llama-3 model triggers automated conversational reminder phone calls via Whisper text-to-speech engine if scheduled doses are missed.' },
        { label: 'Cloud Infrastructure', detail: 'Cloud-native services on Google Cloud Platform and Firebase with CI/CD deployment pipelines.' }
      ],
      tags: ['React Native', 'FastAPI', 'Python', 'MongoDB', 'Gemini Vision', 'Groq Llama-3', 'Whisper', 'GCP', 'Firebase'],
      color: 'border-[#a855f7]',
      headerBg: 'bg-[#a855f7]',
      headerText: 'text-black',
      shadow: '!shadow-[6px_6px_0px_#a855f7]'
    },
    {
      id: 2,
      cat: ['ai', 'fullstack'],
      badge: 'TEAM PROJECT · SIH 2025 RUNNER-UP',
      title: 'FasalSathi',
      sub: 'AI Smart Agriculture & Disease Detection',
      techStackText: 'Python, FastAPI, TensorFlow, OpenCV, React, MongoDB, Google Cloud',
      desc: 'AI agriculture platform combining crop disease detection, crop recommendations and weather-informed farming guidance.',
      techDeepDive: [
        { label: 'Pathology Computer Vision', detail: 'TensorFlow CNN models with OpenCV image preprocessing to identify 20+ botanical leaf diseases from user photo uploads.' },
        { label: 'Weather Telemetry Engine', detail: 'FastAPI microservices integrating meteorological forecasts to anticipate frost, rain, and optimal agrochemical spray windows.' },
        { label: 'Full-Stack Architecture', detail: 'React.js farmer portal and MongoDB database deployed on Google Cloud Platform.' }
      ],
      tags: ['Python', 'FastAPI', 'TensorFlow', 'OpenCV', 'React', 'MongoDB', 'Google Cloud'],
      github: 'https://github.com/Pawankus6261/Fasal-sathi.git',
      color: 'border-[#10b981]',
      headerBg: 'bg-[#10b981]',
      headerText: 'text-black',
      shadow: '!shadow-[6px_6px_0px_#10b981]'
    },
    {
      id: 6,
      cat: ['fullstack', 'ai'],
      badge: 'AGRITECH / SMART PROCUREMENT & DIGITAL QUEUE MANAGEMENT',
      title: 'KisanSetu',
      github: 'https://github.com/Nilesh6251/KisanSetu',
      sub: 'Digital Procurement & Queue Management',
      techStackText: 'Python, FastAPI, PostgreSQL, SQLAlchemy, REST API, JWT',
      desc: 'Digital procurement platform for farmer registration, slot booking, queue updates, procurement tracking and payment status.',
      techDeepDive: [
        { label: 'Digital Procurement Workflow', detail: 'Registration, slot booking, queue status and procurement tracking are organized into one farmer-facing workflow.' },
        { label: 'FastAPI Service Architecture', detail: 'REST APIs, SQLAlchemy and PostgreSQL provide the persistence layer while JWT protects authenticated procurement workflows.' }
      ],
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'REST API', 'JWT'],
      color: 'border-[#facc15]',
      headerBg: 'bg-[#facc15]',
      headerText: 'text-black',
      shadow: '!shadow-[8px_8px_0px_#facc15]'
    },
    {
      id: 8,
      cat: ['mobile', 'iot'],
      badge: 'IOT & INTELLIGENT RIDER SAFETY',
      title: 'Safe Ride Guardian',
      github: 'https://github.com/Nilesh6251/safe-ride-guardian',
      sub: 'Connected Hardware & Software Safety Ecosystem',
      techStackText: 'Hardware: ESP32, MPU6050, MQ-3, IR Sensor, BLE, Buzzer, LED, Battery · Software: React Native, Node.js, Express.js, MongoDB, REST APIs, Embedded C/C++, GPS Integration',
      desc: 'IoT rider-safety prototype connecting smart-helmet sensors to a mobile app for accident alerts, location sharing and SOS support.',
      techDeepDive: [
        { label: 'Connected Helmet Prototype', detail: 'ESP32, MPU6050, MQ-3 and IR sensing components form an illustrative hardware safety layer with BLE communication.' },
        { label: 'Mobile Safety Workflow', detail: 'React Native screens connect pairing, alerts, GPS location sharing, voice navigation and emergency-assistance concepts.' },
        { label: 'Full-Stack Support', detail: 'Node.js, Express.js, MongoDB and REST APIs provide the documented software direction for user, device and accident records.' }
      ],
      tags: ['ESP32', 'MPU6050', 'MQ-3', 'IR Sensor', 'BLE', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Embedded C/C++', 'GPS Integration'],
      color: 'border-[#f97316]',
      headerBg: 'bg-[#f97316]',
      headerText: 'text-black',
      shadow: '!shadow-[6px_6px_0px_#c2410c]'
    },
    {
      id: 9,
      cat: ['ai', 'fullstack', 'agritech'],
      badge: 'AGRITECH & EXPLAINABLE AI',
      title: 'DairyGuard AI',
      github: 'https://github.com/Nilesh6251/DairyGuard-AI',
      sub: 'Intelligent Dairy Health & Mastitis Detection',
      techStackText: 'Python, LightGBM, XGBoost, CatBoost',
      desc: 'An explainable machine learning approach to detecting clinical mastitis in dairy cattle using livestock health data, ensemble classifiers and interpretable feature analysis.',
      techDeepDive: [
        { label: 'Livestock Data', detail: 'The research assembles productive, reproductive, clinical and demographic variables from monthly Italian dairy herd records, including time-windowed features.' },
        { label: 'Biology-Driven Preparation', detail: 'Documented processing includes missing-value imputation, transformations and feature generation guided by biological plausibility.' },
        { label: 'Ensemble Detection', detail: 'Tree-based classifiers including LightGBM, XGBoost and CatBoost are used to model clinical mastitis indicators.' },
        { label: 'Explainable Insights', detail: 'Consensus feature ranking and interaction analysis are used to identify a compact, interpretable subset of indicators.' }
      ],
      tags: ['Python', 'LightGBM', 'XGBoost', 'CatBoost'],
      researchSource: 'https://github.com/gssi/mastitis-detection',
      researchCredit: 'This project presentation credits the original GSSI mastitis-detection implementation. Its README reports evaluation on 41,104 monthly records, including LightGBM accuracy of 88.3% and F1-score of 87.58%. Those metrics are reported by the source research; they have not been independently reproduced for this portfolio entry.',
      color: 'border-[#788b73]',
      headerBg: 'bg-[#788b73]',
      headerText: 'text-black',
      shadow: '!shadow-[6px_6px_0px_#788b73]'
    },
    {
      id: 10,
      cat: ['fullstack', 'creative'],
      badge: 'CREATIVE FRONTEND & MEDIA',
      title: 'Apex Photo Club',
      sub: 'Visual Photography Gallery & Community Showcase',
      techStackText: 'HTML5, CSS3, JavaScript, Responsive Masonry Grid, Lightbox Modal',
      desc: 'Photography portfolio with responsive masonry galleries, category filters and an interactive lightbox.',
      techDeepDive: [
        { label: 'Fluid Masonry Layout', detail: 'Adaptive CSS grid and flexbox layout dynamically adjusting to varying portrait and landscape photo aspect ratios.' },
        { label: 'Interactive Lightbox Modal', detail: 'Zero-bloat modal viewer with smooth keyboard navigation, full-screen expansion, and EXIF detail tags.' }
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Masonry Grid', 'Lightbox API', 'UI/UX'],
      color: 'border-[#facc15]',
      headerBg: 'bg-[#facc15]',
      headerText: 'text-black',
      shadow: '!shadow-[6px_6px_0px_#facc15]'
    }
  ]
};
