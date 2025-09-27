export const mockData = {
  navigation: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" }
  ],
  
  hero: {
    name: "Susmitha Sulige",
    tagline: "AI/ML Engineering Student | Building AI-Powered Solutions & Scalable Web Apps"
  },
  
  about: {
    description: "I'm a motivated B.Tech student specializing in Computer Science Engineering with a focus on AI & ML. With a strong foundation in machine learning, generative AI, and full-stack development, I'm passionate about creating scalable solutions that make a real-world impact.",
    passion: "My journey spans from developing intelligent systems that can predict health outcomes to building end-to-end web applications. I thrive on solving complex problems through code and data-driven insights, always eager to learn and implement cutting-edge technologies.",
    highlights: [
      "Top 10 Winner - AI Challenge",
      "3rd Place - Thoughtspire Hackathon", 
      "86.8% ML Model Accuracy",
      "Multiple Internships",
      "Full-Stack Developer"
    ]
  },
  
  skills: {
    categories: [
      {
        name: "Programming",
        icon: "code",
        skills: ["Python", "JavaScript", "Java", "SQL"]
      },
      {
        name: "AI/ML",
        icon: "brain", 
        skills: ["Machine Learning", "NLP", "TensorFlow", "scikit-learn", "pandas", "NumPy"]
      },
      {
        name: "Web Development",
        icon: "smartphone",
        skills: ["React", "HTML/CSS", "Tailwind", "Bootstrap", "MERN Stack"]
      },
      {
        name: "Tools & Databases",
        icon: "database",
        skills: ["MongoDB", "Git", "VS Code", "Jupyter", "CI/CD"]
      }
    ]
  },
  
  experience: [
    {
      company: "SITER Academy, Norway",
      position: "Fullstack & Cloud Intern",
      duration: "Jun–Aug 2025", 
      achievements: [
        "Built and deployed scalable full-stack web applications for real-time use",
        "Automated workflows by designing and implementing CI/CD pipelines",
        "Gained hands-on experience with cloud deployment and DevOps practices"
      ]
    },
    {
      company: "Tata Forage",
      position: "GenAI Data Analytics Intern",
      duration: "Jul 2025",
      achievements: [
        "Conducted exploratory data analysis and predictive modeling",
        "Presented AI-based strategies through detailed business reports to stakeholders", 
        "Applied generative AI techniques to extract insights from complex datasets"
      ]
    },
    {
      company: "Manac Infotech",
      position: "Web Development Intern",
      duration: "Mar–Apr 2025",
      achievements: [
        "Designed and implemented an ML-based phishing detection system",
        "Integrated end-to-end stack ensuring production-ready deployment",
        "Combined machine learning expertise with web development skills"
      ]
    },
    {
      company: "EY GDS & AICTE", 
      position: "Web Development Intern",
      duration: "Dec 2024–Jan 2025",
      achievements: [
        "Developed responsive MERN applications with authentication features",
        "Enhanced UI/UX by applying industry best practices",
        "Delivered user-centered solutions with modern web technologies"
      ]
    }
  ],
  
  projects: {
    hero: [
      {
        title: "Automatic Resume Relevance Checker",
        category: "AI/ML Application",
        description: "An intelligent web tool built with Streamlit that evaluates and scores resumes against job descriptions. Uses advanced NLP techniques for keyword matching and provides actionable feedback to help candidates optimize their resumes for ATS systems.",
        tech: ["Python", "Streamlit", "NLP", "scikit-learn", "pandas"],
        demo: true,
        github: "https://github.com/susmitha"
      },
      {
        title: "Heart Disease Prediction System", 
        category: "Machine Learning",
        description: "Developed a high-accuracy ML model achieving 86.8% accuracy on patient data. Implemented comprehensive preprocessing, feature engineering, and model evaluation to create a reliable healthcare prediction system.",
        tech: ["Python", "Logistic Regression", "scikit-learn", "pandas", "NumPy"],
        demo: false,
        github: "https://github.com/susmitha"
      },
      {
        title: "E-commerce MERN Application",
        category: "Full-Stack Development", 
        description: "A complete e-commerce platform featuring product listings, shopping cart functionality, and secure user authentication. Built with modern web technologies and integrated with MongoDB for robust data management.",
        tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
        demo: false,
        github: "https://github.com/susmitha"
      }
    ],
    other: [
      {
        title: "Portfolio Website",
        description: "Responsive personal portfolio optimized for SEO and mobile performance.",
        tech: ["HTML", "CSS", "Tailwind", "JavaScript"],
        demo: true
      },
      {
        title: "Phishing Detection System",
        description: "ML-based system for detecting and preventing phishing attacks.",
        tech: ["Python", "Machine Learning", "Flask"],
        demo: false
      },
      {
        title: "Data Analytics Dashboard",
        description: "Interactive dashboard for business intelligence and data visualization.",
        tech: ["Python", "Pandas", "Plotly", "Streamlit"],
        demo: false
      }
    ]
  },
  
  achievements: [
    {
      title: "Top 10 Winner",
      organization: "Great Learning AI Challenge",
      date: "Jul 2025",
      description: "Recognized for innovative AI solution development"
    },
    {
      title: "3rd Place",
      organization: "Thoughtspire Hackathon, Vaagdevi College", 
      date: "2025",
      description: "Developed award-winning project in competitive hackathon"
    }
  ],
  
  certifications: [
    "Pragati: Path to Future – Cohort 5, OnWingspan",
    "AI Primer, OnWingspan", 
    "Build ChatGPT-like Website, IBM",
    "TCS ION Career Edge, TCS"
  ],
  
  contact: {
    email: "suligesusmitha@gmail.com",
    phone: "+91 89785 70554", 
    location: "Warangal, Telangana",
    social: {
      linkedin: "https://linkedin.com/in/susmitha-sulige",
      github: "https://github.com/susmitha",
      portfolio: "#"
    }
  }
};