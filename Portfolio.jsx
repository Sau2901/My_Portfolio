import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Code2, Cloud, Server, Award, Briefcase, GraduationCap, ExternalLink, Download, Menu, X, ChevronDown, Terminal, Boxes, GitBranch } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'skills', 'experience', 'projects', 'education', 'achievements', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navigation = [
    { id: 'home', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  const skills = [
    {
      category: 'Cloud & Infrastructure',
      icon: <Cloud size={32} />,
      color: 'from-blue-500 to-cyan-500',
      items: ['AWS', 'Terraform', 'Amazon EKS', 'EC2', 'VPC', 'IAM', 'Load Balancer']
    },
    {
      category: 'DevOps & CI/CD',
      icon: <GitBranch size={32} />,
      color: 'from-purple-500 to-pink-500',
      items: ['Jenkins', 'ArgoCD', 'GitOps', 'CI/CD Pipelines', 'Docker Hub', 'GitHub Actions']
    },
    {
      category: 'Containers & Orchestration',
      icon: <Boxes size={32} />,
      color: 'from-green-500 to-emerald-500',
      items: ['Docker', 'Kubernetes', 'Helm', 'Container Registry', 'Pod Management']
    },
    {
      category: 'Networking & Security',
      icon: <Server size={32} />,
      color: 'from-orange-500 to-red-500',
      items: ['NGINX Ingress', 'Cert-Manager', 'Let\'s Encrypt', 'TLS/HTTPS', 'Security Groups']
    },
    {
      category: 'Programming & Scripting',
      icon: <Terminal size={32} />,
      color: 'from-indigo-500 to-purple-500',
      items: ['C++', 'Java', 'Python', 'Shell Scripting', 'Groovy', 'SQL']
    },
    {
      category: 'Tools & Platforms',
      icon: <Code2 size={32} />,
      color: 'from-pink-500 to-rose-500',
      items: ['Git', 'GitHub', 'Linux', 'kubectl', 'Apache', 'Citrix']
    }
  ];

  const experiences = [
    {
      company: 'DCG Data Core System Pvt Ltd.',
      role: 'Associate - DevOps & Automation',
      period: 'Apr 2025 - Present',
      description: 'Streamline data processing workflows through automation and efficient system management. Work with Intelligence Pipeline Results, Citrix environments, and Creative Intelligence Desktop to optimize data extraction and reporting processes.',
      current: true,
      color: 'from-green-400 to-emerald-500'
    },
    {
      company: 'Devtown',
      role: 'Data Analyst Intern',
      period: 'Feb 2023 - May 2023',
      description: 'Analyzed data from multiple MNC projects, identifying key trends and optimization opportunities. Applied data-driven insights to improve project workflows, resulting in a 15% increase in project efficiency.',
      current: false,
      color: 'from-blue-400 to-cyan-500'
    }
  ];

  const projects = [
    {
      name: 'QualiBytesShop - Production AWS ECommerce',
      description: 'End-to-end deployment of production-grade ecommerce platform on AWS using Terraform IaC. Provisioned 65+ cloud resources including EC2, EKS cluster, VPC, and IAM roles. Implemented complete CI/CD with Jenkins and ArgoCD following GitOps practices.',
      tools: ['AWS', 'Terraform', 'Kubernetes', 'EKS', 'Jenkins', 'ArgoCD', 'Docker', 'Helm', 'NGINX'],
      highlights: [
        'Infrastructure as Code with Terraform',
        'Jenkins CI with Docker integration',
        'GitOps CD using ArgoCD on EKS',
        'HTTPS/TLS with Cert-Manager',
        'Zero-downtime deployments'
      ],
      github: 'https://github.com/Sau2901/Qualibytes-Ecommerce.git',
      featured: true
    },
    {
      name: 'Notes App - CI/CD Pipeline',
      description: 'Enterprise-grade CI/CD pipeline with Jenkins and GitHub webhooks for automated build, test, and deployment. Containerized application using Docker for consistent deployment across environments.',
      tools: ['Docker', 'Jenkins', 'Git', 'GitHub', 'Linux', 'Apache'],
      highlights: [
        'Automated Docker image management',
        'Zero-downtime deployment',
        'Version-controlled infrastructure'
      ],
      github: 'https://github.com/Sau2901/Notes-App-latest.git',
      featured: false
    },
    {
      name: 'Automated IoT Monitoring System',
      description: 'Fire Fighting Bot with real-time automated detection and response using Arduino and C++. Implemented monitoring, alerts, and incident response protocols.',
      tools: ['IoT', 'Arduino', 'C++', 'Linux'],
      highlights: [
        '90% accuracy in fire detection',
        'Real-time automated response',
        'Embedded systems integration'
      ],
      featured: false
    }
  ];

  const education = [
    {
      degree: 'B.Tech., Electronics and Communication Engineering',
      institution: 'Haldia Institute of Technology, Haldia',
      score: '8.18 CGPA',
      year: '2025'
    },
    {
      degree: 'Senior Secondary',
      institution: 'Himalyan Public School/CBSE',
      score: '79%',
      year: '2020'
    }
  ];

  const achievements = [
    {
      title: '270+ LeetCode Problems',
      description: 'Advanced DSA & algorithmic problem-solving in C++',
      icon: '🏆'
    },
    {
      title: 'Wipro Talent Next Program',
      description: 'DevOps & Cloud Computing - 4 Months',
      icon: '📜'
    },
    {
      title: 'Devtown Certification',
      description: 'Data Analysis & Automation - 4 Months',
      icon: '📜'
    },
    {
      title: 'IEEE Leadership',
      description: 'Public Relation & Management Head, IEEE HIT SB',
      icon: '👥'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SK
            </div>
            
            <div className="hidden md:flex space-x-8">
              {navigation.map(nav => (
                <button
                  key={nav.id}
                  onClick={() => scrollToSection(nav.id)}
                  className={`font-medium transition-all ${
                    activeSection === nav.id 
                      ? 'text-blue-600 border-b-2 border-blue-600' 
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  {nav.label}
                </button>
              ))}
            </div>
            
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {navigation.map(nav => (
                <button
                  key={nav.id}
                  onClick={() => scrollToSection(nav.id)}
                  className={`block w-full text-left px-4 py-2 rounded-lg ${
                    activeSection === nav.id 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {nav.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(99, 102, 241, 0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full text-blue-600 text-sm font-semibold">
              Hi, I'm
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900">
              Saurav Kumar
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-600 mb-6 font-light">
              DevOps Engineer | Cloud & Automation Specialist 🚀
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Deploying production-grade cloud infrastructure on AWS using Terraform, Kubernetes, and GitOps. 
              Specialized in CI/CD automation, container orchestration, and enterprise-level DevOps workflows.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <a href="mailto:sk0884518@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg">
                <Mail size={20} />
                Contact Me
              </a>
              <button className="flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg border border-gray-200">
                <Download size={20} />
                Resume
              </button>
            </div>
            
            <div className="flex gap-4">
              <a href="https://github.com/sau2901" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-all transform hover:scale-110">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/SauravKumar" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-all transform hover:scale-110">
                <Linkedin size={24} />
              </a>
              <a href="mailto:sk0884518@gmail.com" className="p-3 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-all transform hover:scale-110">
                <Mail size={24} />
              </a>
              <a href="tel:+919798127831" className="p-3 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-all transform hover:scale-110">
                <Phone size={24} />
              </a>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl transform rotate-6 animate-pulse"></div>
              <div className="absolute inset-0 w-full h-96 bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl flex items-center justify-center">
                <div className="text-white text-center p-8">
                  <Code2 size={80} className="mx-auto mb-4" />
                  <h3 className="text-2xl font-bold">DevOps Engineer</h3>
                  <p className="mt-2">Building scalable cloud infrastructure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-gray-400" />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            What I Do 💻
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            My expertise spans across cloud infrastructure, automation, and modern DevOps practices
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100">
                <div className={`inline-block p-4 bg-gradient-to-br ${skill.color} rounded-xl mb-4 text-white`}>
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            Work Experience 💼
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            My professional journey in DevOps and automation
          </p>
          
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div key={idx} className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                <div className="flex flex-wrap items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                      <Briefcase className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{exp.role}</h3>
                      <p className="text-lg text-blue-600 font-semibold">{exp.company}</p>
                    </div>
                  </div>
                  {exp.current && (
                    <span className={`px-4 py-2 bg-gradient-to-r ${exp.color} text-white rounded-full text-sm font-bold shadow-lg`}>
                      Current
                    </span>
                  )}
                </div>
                <p className="text-gray-500 mb-4 font-medium">{exp.period}</p>
                <p className="text-gray-700 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            Big Projects 🚀
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Production-grade applications and infrastructure I've built
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border ${project.featured ? 'border-orange-300 md:col-span-2' : 'border-gray-100'}`}>
                {project.featured && (
                  <div className="flex justify-end mb-2">
                    <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full text-xs font-bold">
                      FEATURED
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{project.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tools.map((tool, i) => (
                    <span key={i} className={`px-3 py-1 ${project.featured ? 'bg-orange-50 text-orange-700' : 'bg-blue-50 text-blue-700'} rounded-full text-xs font-medium`}>
                      {tool}
                    </span>
                  ))}
                </div>
                
                <ul className="space-y-2 mb-4">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className={project.featured ? 'text-orange-500' : 'text-blue-500'}>✓</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
                
                {project.github && (
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    View on GitHub
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            Education 🎓
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            My academic background and qualifications
          </p>
          
          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 shadow-lg border border-gray-200">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-700 mt-1">{edu.institution}</p>
                    <div className="flex flex-wrap gap-4 mt-3">
                      <span className="px-3 py-1 bg-white rounded-full text-blue-600 font-semibold text-sm">
                        {edu.score}
                      </span>
                      <span className="px-3 py-1 bg-white rounded-full text-gray-600 font-semibold text-sm">
                        {edu.year}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            Achievements & Certifications 🏆
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Recognition and certifications I've earned
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{achievement.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's Connect! 📬
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Feel free to reach out for collaborations, opportunities, or just a chat about DevOps!
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="mailto:sk0884518@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg font-semibold">
              <Mail size={20} />
              sk0884518@gmail.com
            </a>
            <a href="tel:+919798127831" className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg font-semibold">
              <Phone size={20} />
              +91-9798127831
            </a>
          </div>
          
          <div className="flex justify-center gap-6">
            <a href="https://github.com/sau2901" target="_blank" rel="noopener noreferrer" className="p-4 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all transform hover:scale-110">
              <Github size={28} />
            </a>
            <a href="https://www.linkedin.com/in/SauravKumar" target="_blank" rel="noopener noreferrer" className="p-4 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all transform hover:scale-110">
              <Linkedin size={28} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2025 Saurav Kumar. Made with ❤️ using React & Tailwind CSS</p>
          <p className="text-gray-500 text-sm mt-2">Dinapore, Bihar, India 🇮🇳</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
