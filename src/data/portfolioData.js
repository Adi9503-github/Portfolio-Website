const portfolioData = {
  hero: {
    name: "BURRA ANANT ADITYA",
    title: "Data Scientist & AI/ML Engineer",
    tagline: "Transforming complex data into actionable insights and intelligent solutions",
    resumeLink: "#",
    contactLink: "#contact"
  },
  
  about: {
    summary: "I'm a passionate Data Scientist and Machine Learning Engineer with expertise in developing innovative solutions for complex problems. My work focuses on leveraging analytics, machine learning algorithms, and data visualization techniques to extract meaningful insights from large datasets.",
    // Add your Cloudinary image URL here - replace with your actual Cloudinary URL
    imageUrl: "https://res.cloudinary.com/dgigdtj9q/image/upload/v1763878072/WhatsApp_Image_2025-11-22_at_10.36.47_19cdeba2_hagjil.jpg" // Empty string means no image, add your Cloudinary URL here to display an image
  },
  
  experience: [
    {
      role: "Research Intern",
      company: "National Institute of Technology Calicut",
      duration: "May 2024 - August 2024",
      responsibilities: [
        "Developed an AI-powered traffic signal optimization system using YOLOv7 object detection and SCOOT algorithm, achieving 88% accuracy in real-time traffic management",
        "Implemented deep learning architectures including Mask-RCNN and CNNs for adaptive traffic flow analysis using real-time image processing techniques",
        "Collaborated with cross-functional teams to deliver data-driven solutions, focusing on analytics, data processing, and visualization to generate actionable insights",
        "Enhanced problem-solving capabilities through structured project environments and strengthened team collaboration skills"
      ]
    }
  ],
  
  education: [
    {
      institution: "Vellore Institute of Technology, Chennai Campus",
      degree: "B.Tech in Computer Science and Engineering (AI & ML)",
      duration: "2021 - 2025",
      gpa: "CGPA: 7.48/10"
    }
  ],
  
  skills: {
    programming: ["Python", "SQL", "JavaScript", "C++", "R"],
    machineLearning: ["Deep Learning", "Neural Networks", "Computer Vision", "NLP", "Predictive Modeling", "Feature Engineering", "PyTorch", "TensorFlow", "Scikit-learn"],
    tools: ["Pandas", "NumPy", "OpenCV", "Matplotlib", "Seaborn", "Plotly", "Streamlit", "Git", "Docker", "AWS", "Google Cloud", "Power BI", "Tableau"],
    softSkills: ["Data Storytelling", "Communication", "Problem-Solving", "Project Management", "Cross-functional Collaboration"]
  },
  
  projects: [
    {
      title: "Titanic Survival Prediction",
      duration: "2024",
      description: "This project predicts passenger survival on the Titanic using machine learning models like Logistic Regression and Random Forest.",
      details: "includes comprehensive data exploration, preprocessing pipelines, hyperparameter tuning, and model evaluation in a Jupyter notebook, showcasing proficiency in Machine learning and algorithms.",
      techStack: ["Python", "Pandas", "Logistic Regression", "Hyperparameter Tuning"],
      links: {
        github: "https://github.com/Adi9503-github/Titanic-Survival-Prediction-Project",
        
      }
    },
    {
      title: "Credit Risk Evaluation using LSTM and RNN",
      duration: "2024",
      description: "A sophisticated machine learning system for predicting credit risk using advanced feature selection techniques and LSTM neural networks.",
      details: "Implemented Weight of Evidence (WOE) encoding, KNN imputation, PCA, and LassoCV for feature selection. Developed an LSTM neural network for classification with comprehensive model evaluation pipelines using precision, recall, and F1-score metrics.",
      techStack: ["Python", "Scikit-learn", "Keras", "TensorFlow", "NumPy", "Pandas", "Seaborn"],
      links: {
        github: "https://github.com/Adi9503-github/Credit-Risk-Evaluation-using-LSTM-and-RNN",
        
      }
    },
    {
      title: "Wildfire Detection using UAV and Deep Learning",
      duration: "2025",
      description: "A hybrid deep learning model combining CNNs, U-Net, and Vision Transformers for precise wildfire segmentation and detection using aerial imagery.",
      details: "Trained the model on the FLAME dataset to detect various wildfire conditions with 90% accuracy. Utilized real-time video and aerial imagery for model training, demonstrating expertise in computer vision and environmental monitoring applications.",
      techStack: ["Python", "CNNs", "U-Net", "Vision Transformers", "OpenCV"],
      links: {
        github: "https://github.com/Adi9503-github/Wildfire-Detection-using-UAV-for-Machine-Learning",
        
      }
    }
  ],
  
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      year: "2023",
      vendor: "Amazon Web Services",
      skills: ["EC2", "S3", "Cloud Operations", "Security", "Networking"],
      certificateUrl: "https://drive.google.com/file/d/1muk0gZHkqQV9cUMs56W-STyHXXpy386e/view?usp=drive_link"
    },
    {
      name: "Google Cloud Digital Leader",
      year: "2023",
      vendor: "Google Cloud",
      skills: ["Cloud Infrastructure", "Data Analytics", "Machine Learning", "Security"],
      certificateUrl: "https://drive.google.com/file/d/18oe7-IgluwX3gORDi713JH-PL6b_dGzA/view?usp=drive_link"
    }
  ],
  
  contact: {
    email: "burra.aditya2003@gmail.com",
    phone: "+91-9866466088",
    location: "Kochi, Kerala, India",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/burraanantaditya",
      github: "https://github.com/Adi9503-github"
    }
  }
};

export default portfolioData;