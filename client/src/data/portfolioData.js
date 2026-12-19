export const resumeData = {
  personal: {
    name: 'NILESH VERMA',
    title: 'B.Tech Information Technology Student',
    role: 'AI & Full Stack Developer (Next.js · Node.js · FastAPI)',
    email: 'nileshverma0052@gmail.com',
    phone: '+91 9754512932',
    location: 'Bhopal, Madhya Pradesh, India',
    linkedin: 'https://linkedin.com/in/nilesh-verma-9845a3266',
    github: 'https://github.com/Nilesh6251',
    summary: 'B.Tech Information Technology student with hands-on project experience building full-stack, cloud-deployed applications using Next.js, Node.js, Express.js, React.js, and FastAPI. Skilled in modern JavaScript (ES6+), Python, MongoDB, SQL, and cloud deployment (AWS, Google Cloud). Completed a Google Cloud Generative AI virtual internship focused on Vertex AI and prompt engineering. Seeking a software development internship to apply and further strengthen technical expertise across modern web and cloud architectures.'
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
    languages: ['JavaScript (ES6+)', 'Python', 'C++', 'C'],
    frontend: ['Next.js (App Router / SSR)', 'React.js', 'React Native (Expo)', 'Tailwind CSS', 'HTML5', 'CSS3'],
    backend: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT Authentication'],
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
        'Built and deployed generative AI applications using Vertex AI on Google Cloud.',
        'Completed multiple Google Cloud Skill Boost labs covering prompt engineering and LLM fundamentals.',
        'Applied cloud deployment workflows to real-world, AI-driven solutions.'
      ]
    }
  ],

  certifications: [
    {
      title: 'Gen AI Academy Completion Certificate',
      issuer: 'Hack2Skill',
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
      title: '2nd Runner-Up — Internal Smart India Hackathon (SIH) 2025',
      org: 'Bansal Institute of Science & Technology',
      desc: 'Awarded 2nd Runner-Up position for engineering FasalSathi, an AI-powered smart agriculture platform integrating Computer Vision disease detection with automated localized farmer advisories.'
    },
    {
      title: 'Google Cloud Skill Boost Badges',
      org: 'Google Cloud Training',
      desc: 'Earned multiple verified Google Cloud Skill Boost badges in Generative AI, Prompt Engineering, Large Language Models (LLMs), and Cloud Architecture.'
    }
  ],

  projects: [
    {
      id: 1,
      cat: ['ai', 'mobile'],
      badge: 'HEALTHCARE AI · PERSONAL PROJECT',
      title: 'MediSync',
      sub: 'Intelligent Healthcare. Connected Care.',
      techStackText: 'React Native, Python, FastAPI, MongoDB, OCR, Generative AI, REST APIs',
      desc: 'MediSync is an AI-powered healthcare platform designed to connect doctors, patients and caregivers through a unified digital ecosystem. It simplifies prescription management using OCR and AI-assisted processing, supports medication adherence through automated reminders, enables caregiver coordination and provides an intelligent AI Nurse assistant for conversational support and application navigation.',
      techDeepDive: [
        { label: 'Multimodal OCR & Vision', detail: 'Google Gemini Vision 1.5 & OpenCV preprocessing pipeline extracts drug dosage, timing, and physician notes directly from handwritten and blurred prescription scans.' },
        { label: 'Voice AI & Escalation', detail: 'Groq-accelerated Llama-3 model triggers automated conversational reminder phone calls via Whisper text-to-speech engine if scheduled doses are missed.' },
        { label: 'Cloud Infrastructure', detail: 'Cloud-native services on Google Cloud Platform and Firebase with CI/CD deployment pipelines.' }
      ],
      tags: ['React Native', 'FastAPI', 'Python', 'MongoDB', 'Gemini Vision', 'Groq Llama-3', 'Whisper', 'GCP', 'Firebase'],
      github: 'https://github.com/Nilesh6251/medicine-.git',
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
      desc: 'Plant disease detection CV model with crop recommendation engine and weather insights. Built an AI-powered agriculture platform enabling disease detection, crop recommendations, and smart farming advisory.',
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
      sub: 'Digital Procurement & Queue Management',
      techStackText: 'Python, FastAPI, PostgreSQL, SQLAlchemy, REST API, JWT',
      desc: 'KisanSetu is a centralized agricultural procurement platform designed to connect farmers with procurement centers through digital registration, smart slot booking, queue management, procurement tracking and payment status monitoring. It aims to reduce unnecessary travel, waiting times and manual procurement processes.',
      techDeepDive: [
        { label: 'Digital Procurement Workflow', detail: 'Registration, slot booking, queue status and procurement tracking are organized into one farmer-facing workflow.' },
        { label: 'FastAPI Service Architecture', detail: 'REST APIs, SQLAlchemy and PostgreSQL provide the persistence layer while JWT protects authenticated procurement workflows.' }
      ],
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'REST API', 'JWT'],
      github: 'https://github.com/Nilesh6251/KisanSetu.git',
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
      sub: 'Connected Hardware & Software Safety Ecosystem',
      techStackText: 'Hardware: ESP32, MPU6050, MQ-3, IR Sensor, BLE, Buzzer, LED, Battery · Software: React Native, Node.js, Express.js, MongoDB, REST APIs, Embedded C/C++, GPS Integration',
      desc: 'Safe Ride Guardian is an intelligent hardware and software-based rider safety system that integrates IoT-enabled smart helmet technology with a connected mobile application. The system is designed to detect accidents, monitor helmet usage, detect alcohol consumption and initiate emergency assistance. Bluetooth connectivity enables communication between the smart helmet and mobile application, supporting GPS-based location sharing, emergency alerts, voice navigation and safety monitoring.',
      techDeepDive: [
        { label: 'Connected Helmet Prototype', detail: 'ESP32, MPU6050, MQ-3 and IR sensing components form an illustrative hardware safety layer with BLE communication.' },
        { label: 'Mobile Safety Workflow', detail: 'React Native screens connect pairing, alerts, GPS location sharing, voice navigation and emergency-assistance concepts.' },
        { label: 'Full-Stack Support', detail: 'Node.js, Express.js, MongoDB and REST APIs provide the documented software direction for user, device and accident records.' }
      ],
      tags: ['ESP32', 'MPU6050', 'MQ-3', 'IR Sensor', 'BLE', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Embedded C/C++', 'GPS Integration'],
      github: 'https://github.com/Nilesh6251/safe-ride-guardian.git',
      color: 'border-[#3b82f6]',
      headerBg: 'bg-[#3b82f6]',
      headerText: 'text-black',
      shadow: '!shadow-[6px_6px_0px_#3b82f6]'
    },
    {
      id: 10,
      cat: ['fullstack', 'creative'],
      badge: 'CREATIVE FRONTEND & MEDIA',
      title: 'Apex Photo Club',
      sub: 'Visual Photography Gallery & Community Showcase',
      techStackText: 'HTML5, CSS3, JavaScript, Responsive Masonry Grid, Lightbox Modal',
      desc: 'High-aesthetic photography club platform featuring fluid masonry layouts, interactive category filtering, and modal lightbox photo viewers. Designed for visual artists to exhibit curated high-resolution albums with fast loading times.',
      techDeepDive: [
        { label: 'Fluid Masonry Layout', detail: 'Adaptive CSS grid and flexbox layout dynamically adjusting to varying portrait and landscape photo aspect ratios.' },
        { label: 'Interactive Lightbox Modal', detail: 'Zero-bloat modal viewer with smooth keyboard navigation, full-screen expansion, and EXIF detail tags.' }
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Masonry Grid', 'Lightbox API', 'UI/UX'],
      github: 'https://github.com/Nilesh6251/apexphotoclub.git',
      color: 'border-[#facc15]',
      headerBg: 'bg-[#facc15]',
      headerText: 'text-black',
      shadow: '!shadow-[6px_6px_0px_#facc15]'
    }
  ]
};
