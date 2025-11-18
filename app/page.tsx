"use client";

import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import SkillsGrid from "@/components/SkillsGrid";
import ProjectCard from "@/components/ProjectCard";
import Timeline from "@/components/Timeline";
import { motion } from "framer-motion";
import { Award, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

// Skills data
const skillsData = [
  {
    name: "Programming Languages",
    skills: [
      "Python",
      "Java",
      "C",
      "JavaScript",
      "TypeScript",
      "R",
      "SQL",
      "HTML/CSS",
    ],
  },
  {
    name: "Frameworks & Libraries",
    skills: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    name: "Machine Learning & Data",
    skills: [
      "Deep Learning",
      "CNNs",
      "LSTMs",
      "RBF Networks",
      "Predictive Modeling",
      "Feature Engineering",
      "Data Visualization",
      "Statistical Analysis",
    ],
  },
  {
    name: "Databases",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    name: "Cloud & DevOps",
    skills: [
      "AWS",
      "Docker",
      "Git",
      "GitHub",
      "CI/CD",
      "Linux",
      "REST APIs",
    ],
  },
];

// Projects data
const projectsData = [
  {
    title: "Flight Reservation System",
    description:
      "A comprehensive full-stack web application for managing flight bookings with role-based access control, real-time seat availability, and secure payment processing.",
    technologies: ["JSP", "MySQL", "Java", "HTML", "CSS", "JavaScript"],
    features: [
      "User authentication and role-based access (Admin, Customer)",
      "Real-time flight search and booking",
      "Seat selection with availability tracking",
      "Payment processing integration",
      "Booking history and management",
      "Admin dashboard for flight management",
    ],
    problem:
      "Created a scalable booking system to handle multiple user roles and complex reservation workflows with data integrity.",
    impact:
      "Demonstrated full-stack development skills with database design, server-side logic, and user interface implementation.",
    githubUrl: "https://github.com/sanjeevkathiravan/flight-reservation",
  },
  {
    title: "LeNet-5 RBF Digit Recognition",
    description:
      "A hybrid neural network architecture combining Convolutional Neural Networks (LeNet-5) with Radial Basis Function networks for enhanced digit recognition accuracy on Kaggle datasets.",
    technologies: ["PyTorch", "Python", "NumPy", "Matplotlib"],
    features: [
      "LeNet-5 CNN architecture implementation",
      "RBF network integration for classification",
      "Data augmentation and preprocessing",
      "Model training and validation",
      "Performance visualization and metrics",
      "Kaggle dataset integration",
    ],
    problem:
      "Developed a hybrid approach to improve digit recognition accuracy by combining the spatial feature extraction of CNNs with the classification power of RBF networks.",
    impact:
      "Achieved high accuracy on standard digit recognition benchmarks, demonstrating advanced understanding of deep learning architectures.",
    githubUrl: "https://github.com/sanjeevkathiravan/lenet-rbf-digits",
  },
  {
    title: "CVD Risk Prediction Model",
    description:
      "A comprehensive machine learning analysis project predicting cardiovascular disease risk using multiple algorithms with statistical comparison and advanced data visualization.",
    technologies: ["R", "Machine Learning", "Statistical Analysis", "Data Visualization"],
    features: [
      "Multiple ML model comparison (Logistic Regression, Random Forest, SVM)",
      "Feature importance analysis",
      "Risk stratification and probability scoring",
      "Comprehensive data visualization",
      "Statistical significance testing",
      "Model performance metrics (AUC, Accuracy, Precision, Recall)",
    ],
    problem:
      "Built predictive models to identify individuals at risk for cardiovascular disease using clinical and demographic features, enabling early intervention.",
    impact:
      "Provided actionable insights through model comparison and visualization, demonstrating expertise in both ML and statistical analysis.",
    githubUrl: "https://github.com/sanjeevkathiravan/cvd-risk-prediction",
  },
  {
    title: "Warehouse Inventory System",
    description:
      "An efficient inventory management system built with Java, focusing on data structures and algorithms for optimal performance in large-scale warehouse operations.",
    technologies: ["Java", "Data Structures", "Algorithms", "OOP"],
    features: [
      "Efficient inventory tracking and management",
      "Search and sorting algorithms optimization",
      "Stock level monitoring and alerts",
      "Transaction history and reporting",
      "Object-oriented design patterns",
      "Performance-optimized data structures",
    ],
    problem:
      "Designed a system to efficiently manage warehouse inventory with fast search, update, and reporting capabilities using optimized algorithms.",
    impact:
      "Demonstrated strong algorithmic thinking and software engineering principles, creating a scalable solution for inventory management.",
    githubUrl: "https://github.com/sanjeevkathiravan/warehouse-inventory",
  },
  {
    title: "Optimization of Matrix Operations",
    description:
      "A high-performance C implementation of matrix operations with cache locality optimizations, demonstrating systems-level programming and performance engineering.",
    technologies: ["C", "Performance Optimization", "Cache Locality", "Memory Management"],
    features: [
      "Optimized matrix multiplication algorithms",
      "Cache-friendly memory access patterns",
      "Block matrix operations",
      "Performance benchmarking and profiling",
      "Memory-efficient implementations",
      "SIMD optimizations where applicable",
    ],
    problem:
      "Optimized matrix operations for better cache utilization and reduced memory access time, critical for large-scale computations.",
    impact:
      "Achieved significant performance improvements through cache locality optimizations, showcasing systems programming expertise.",
    githubUrl: "https://github.com/sanjeevkathiravan/matrix-optimization",
  },
];

// Experience data
const experienceData = [
  {
    title: "Data Science Intern",
    company: "Cholamandalam Finance",
    location: "Remote",
    period: "2024",
    description: [
      "Developed and deployed machine learning forecasting models using LSTM networks, PyTorch, and TensorFlow to predict financial trends and support business decision-making.",
      "Achieved 96% accuracy in forecasting models by implementing advanced feature engineering techniques and optimizing hyperparameters.",
      "Consolidated and processed large-scale datasets combining macroeconomic indicators with internal company data, ensuring data quality and consistency.",
      "Implemented Recursive Feature Elimination (RFE) for optimal feature selection, improving model performance while reducing computational complexity.",
    ],
    achievements: [
      "96% model accuracy on financial forecasting",
      "Processed and analyzed multi-source datasets",
      "Optimized feature selection using RFE",
      "Deployed production-ready ML models",
    ],
  },
  {
    title: "Volunteer",
    company: "Liberty Science Center",
    location: "Jersey City, NJ",
    period: "2023",
    description: [
      "Engaged with visitors to explain complex scientific concepts in accessible ways, developing strong communication and presentation skills.",
      "Led educational workshops and demonstrations, fostering interest in STEM fields among diverse audiences.",
      "Collaborated with team members to organize events and manage visitor flow during peak hours.",
    ],
    achievements: [
      "Enhanced public speaking and communication abilities",
      "Developed leadership skills through workshop facilitation",
      "Contributed to STEM education outreach",
    ],
  },
];

// Certifications data
const certifications = [
  {
    name: "Machine Learning Specialization",
    issuer: "Coursera",
    year: "2024",
  },
  {
    name: "Deep Learning Fundamentals",
    issuer: "DeepLearning.AI",
    year: "2024",
  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2023",
  },
];

// Statistics
const stats = [
  { label: "ML Models Built", value: "6+" },
  { label: "Full-Stack Projects", value: "8+" },
  { label: "Years of CS Experience", value: "3" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <SectionHeader
            title="About Me"
            subtitle="Building intelligent systems and data-driven solutions"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-4 gradient-text">
                Computer Science & Data Science Double Major
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I&apos;m a passionate software engineer and data scientist currently
                pursuing a double major in Computer Science and Data Science at
                Rutgers University. My work focuses on building intelligent
                systems that solve real-world problems through clean code,
                machine learning, and data-driven insights.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                With a strong foundation in both theoretical computer science and
                practical data science, I specialize in:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Predictive modeling and machine learning</li>
                <li>Cloud deployment and scalable architectures</li>
                <li>Data engineering and ETL pipelines</li>
                <li>Distributed systems and optimization</li>
              </ul>
              <p className="text-gray-300 leading-relaxed">
                I&apos;m always excited to work on challenging projects that combine
                cutting-edge technology with practical applications, whether it&apos;s
                building full-stack applications, training deep learning models,
                or optimizing system performance.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-3 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass rounded-lg p-6 text-center"
                >
                  <div className="text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="container mx-auto max-w-6xl">
          <SectionHeader
            title="Skills"
            subtitle="Technologies and tools I work with"
          />
          <SkillsGrid categories={skillsData} />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <SectionHeader
            title="Projects"
            subtitle="Building solutions that make an impact"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectsData.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="container mx-auto max-w-4xl">
          <SectionHeader
            title="Experience"
            subtitle="Professional journey and achievements"
          />
          <Timeline items={experienceData} />
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <SectionHeader
            title="Certifications"
            subtitle="Continuous learning and professional development"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-lg p-6 text-center hover:border-primary/50 transition-all group cursor-pointer"
              >
                <Award className="h-12 w-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2 gradient-text">
                  {cert.name}
                </h3>
                <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
                <p className="text-gray-500 text-xs">{cert.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-2xl">
          <SectionHeader
            title="Get In Touch"
            subtitle="Let's build something extraordinary"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-lg p-8 md:p-12 text-center"
          >
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              I&apos;m always open to discussing new opportunities, interesting
              projects, or just having a conversation about technology and
              innovation. Feel free to reach out!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="mailto:sanjeevkathiravan@example.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Send Email
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a
                  href="https://linkedin.com/in/sanjeevkathiravan"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

