import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  ChevronRight, Code2, Database, Layout, Smartphone,
  Terminal, Award, Star, Zap, Cpu, Layers, MailPlus,
  Moon, Sun, Briefcase
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

// --- STYLES & ANIMATIONS ---
const customStyles = `
  html { 
    scroll-behavior: smooth; 
  }
  
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .reveal.active {
    opacity: 1;
    transform: translateY(0);
  }

  .text-gradient {
    background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .bg-gradient-primary {
    background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-10px) rotate(2deg); }
    66% { transform: translateY(10px) rotate(-2deg); }
  }

  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .delay-1 { animation-delay: 1s; }
  .delay-2 { animation-delay: 2s; }
  .delay-3 { animation-delay: 3s; }

  /* Beautiful subtle grid background */
  .bg-grid-pattern {
    background-size: 40px 40px;
    background-image: linear-gradient(to right, rgba(99, 102, 241, 0.05) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(99, 102, 241, 0.05) 1px, transparent 1px);
  }

  .glass-effect {
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
`;

// --- DATA ---
const SKILLS = [
  { category: "Languages", icon: "Code2", items: ["Java", "Python", "JavaScript", "Dart", "C", "HTML/CSS"] },
  { category: "Frameworks & Tech", icon: "Layers", items: ["Flutter", "Web Development", "Backend Development", "Firebase"] },
  { category: "Databases", icon: "Database", items: ["MySQL", "NoSQL (Basic)"] },
  { category: "Tools & AI", icon: "Cpu", items: ["Git", "VS Code", "Android Studio", "AI Tools"] }
];

const PROJECTS_DATA = [
  {
    title: "Artisan Prototype",
    description: "AI-powered prototype designed to support artisans using intelligent content generation and modern UI design.",
    features: ["AI content generation", "Modern UI prototype", "Artisan-focused design", "Scalable architecture"],
    techStack: ["Flutter", "AI Tools", "Dart"],
    role: "Designed UI & Integrated AI features",
    githubLink: "https://github.com/varshini-6996/artisan_prototype"
  },
  {
    title: "Marketing AI Tools",
    description: "A comprehensive collection of AI-powered tools designed to help with marketing content generation and productivity.",
    features: ["Automation tools", "Productivity-focused UI", "Modular design", "API Integration"],
    techStack: ["Flutter", "OpenAI API", "State Mgmt"],
    role: "Built UI & implemented AI logic",
    githubLink: "https://github.com/varshini-6996/market-ai-suite"
  },
  {
    title: "College Marketplace",
    description: "A student marketplace application allowing seamless buying and selling within the college community.",
    features: ["Product upload", "Student authentication", "Clean UI", "Real-time updates"],
    techStack: ["Flutter", "Firebase Auth", "Cloud Firestore"],
    role: "Lead Developer & UI Designer",
    githubLink: "https://github.com/varshini-6996/collegemarketplace"
  }
];

const IconRenderer = ({ name, size = 20, className = "" }) => {
  const icons = {
    Code2, Database, Layout, Smartphone, Terminal, 
    Award, Star, Zap, Cpu, Layers, MailPlus, Briefcase, Mail
  };
  const IconComponent = icons[name] || Terminal;
  return <IconComponent size={size} className={className} />;
};

// --- HOOKS ---
const useScrollReveal = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const revealCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    };
    
    const observer = new IntersectionObserver(revealCallback, {
      root: null,
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });
    
    reveals.forEach(reveal => observer.observe(reveal));
    return () => observer.disconnect();
  }, []);
};

// --- COMPONENTS ---

const Navbar = ({ activeSection, isDark, toggleDark }) => {
  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];
  
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b glass-effect ${
      isDark ? 'bg-slate-950/70 border-slate-800/50' : 'bg-white/70 border-slate-200/50'
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className={`font-bold text-2xl tracking-tighter flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-primary text-white shadow-lg shadow-indigo-500/30">
            V
          </div>
          <span>Varshini</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className={`text-sm font-semibold transition-all duration-300 hover:text-indigo-500
                ${activeSection === link.toLowerCase() ? 'text-indigo-500' : (isDark ? 'text-slate-400' : 'text-slate-600')}`}
            >
              {link}
            </a>
          ))}
          <button 
            onClick={toggleDark}
            className={`p-2.5 rounded-full transition-all duration-300 ${isDark ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'} shadow-sm`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <button onClick={toggleDark} className="md:hidden p-2">
            {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-700" />}
        </button>
      </div>
    </nav>
  );
};

const Hero = ({ isDark }) => (
  <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 flex items-center overflow-hidden">
    {/* Background Decorative Elements */}
    <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-float ${isDark ? 'bg-indigo-600' : 'bg-indigo-300'}`}></div>
    <div className={`absolute top-40 right-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-float delay-2 ${isDark ? 'bg-purple-600' : 'bg-purple-300'}`}></div>

    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
      <div className="reveal">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-8 border ${
          isDark ? 'bg-indigo-950/30 text-indigo-300 border-indigo-500/20' : 'bg-indigo-50 text-indigo-600 border-indigo-100'
        }`}>
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
          Innovating with Code & AI
        </div>
        <h1 className={`text-6xl md:text-8xl font-black mb-6 tracking-tighter ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Hi, I'm <br />
          <span className="text-gradient">Varshini</span>
        </h1>

        <p className={`text-lg mb-10 leading-relaxed max-w-xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          I am a Computer Science Engineering student at Stanley College of Engineering and Technology for Women, deeply passionate about technology and coding. I enjoy exploring new tools, solving problems, and building applications that make a difference.
        </p>
        
        <div className="flex flex-wrap gap-5">
          <a href="#projects" className="px-8 py-3.5 rounded-xl font-bold transition-all transform hover:-translate-y-1 bg-gradient-primary text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40">
            View Projects
          </a>
          <a href="#contact" className={`px-8 py-3.5 rounded-xl font-bold border-2 transition-all transform hover:-translate-y-1 ${
            isDark ? 'border-slate-700 text-slate-300 hover:bg-slate-800' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}>
            Contact Me
          </a>
        </div>
      </div>
      
      <div className="hidden md:flex justify-center items-center reveal relative">
         <div className="grid grid-cols-2 gap-6 relative z-10">
            <div className={`w-36 h-36 rounded-3xl flex items-center justify-center transition-all animate-float shadow-xl glass-effect ${isDark ? 'bg-slate-900/80 border border-slate-800' : 'bg-white/80 border border-slate-100'}`}>
              <Code2 size={48} className="text-indigo-500"/>
            </div>
            <div className="w-36 h-36 rounded-3xl flex items-center justify-center transition-all animate-float delay-1 translate-y-12 shadow-xl bg-gradient-primary text-white">
              <Smartphone size={48}/>
            </div>
            <div className={`w-36 h-36 rounded-3xl flex items-center justify-center transition-all animate-float delay-2 -translate-y-12 shadow-xl glass-effect ${isDark ? 'bg-slate-900/80 border border-slate-800' : 'bg-white/80 border border-slate-100'}`}>
              <Cpu size={48} className="text-purple-500"/>
            </div>
            <div className={`w-36 h-36 rounded-3xl flex items-center justify-center transition-all animate-float delay-3 shadow-xl glass-effect ${isDark ? 'bg-slate-900/80 border border-slate-800' : 'bg-white/80 border border-slate-100'}`}>
              <Layout size={48} className="text-indigo-500"/>
            </div>
         </div>
      </div>
    </div>
  </section>
);

const About = ({ isDark }) => (
  <section id="about" className={`py-32 transition-colors relative ${isDark ? 'bg-slate-900/30' : 'bg-slate-50/50'}`}>
    <div className="max-w-6xl mx-auto px-6">
      <div className="reveal grid md:grid-cols-3 gap-16 items-center">
        <div className="md:col-span-1">
          <h2 className={`text-5xl font-black mb-6 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>About Me</h2>
          <div className="w-20 h-2 bg-gradient-primary rounded-full"></div>
        </div>
        <div className="md:col-span-2 relative">
          <div className={`absolute -left-6 top-0 bottom-0 w-1 rounded-full ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
          <div className={`space-y-8 text-xl ${isDark ? 'text-slate-300' : 'text-slate-600'} leading-relaxed pl-8`}>
            <p>
              I'm a 2nd-year CSE student at Stanley College of Engineering and Technology for Women. My work centers on creating 
              applications that are not only functional but <span className="font-bold text-gradient">smart</span>.
            </p>
            <p>
              Intrested in AI and Web development, I enjoy the challenge of building cross-platform solutions. 
              I am a consistent learner, actively striving to improve my problem solving ability.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Skills = ({ isDark }) => (
  <section id="skills" className="py-32">
    <div className="max-w-6xl mx-auto px-6">
      <div className="reveal mb-20">
        <h2 className={`text-5xl font-black mb-6 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Skills</h2>
        <div className="w-20 h-2 bg-gradient-primary rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SKILLS.map((skillGroup, index) => (
          <div key={index} className={`reveal group p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border ${
            isDark ? 'bg-slate-900 border-slate-800 hover:shadow-indigo-500/10 hover:border-indigo-500/30' : 'bg-white border-slate-200 hover:shadow-indigo-500/10 hover:border-indigo-200'
          }`}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-300 ${isDark ? 'bg-slate-800 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white' : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white'}`}>
              <IconRenderer name={skillGroup.icon} size={28} />
            </div>
            <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-2.5">
              {skillGroup.items.map((skill, i) => (
                <span key={i} className={`text-sm px-4 py-2 rounded-xl font-semibold transition-colors ${
                  isDark ? 'bg-slate-800/50 text-slate-300 group-hover:bg-slate-800' : 'bg-slate-50 text-slate-600 group-hover:bg-slate-100'
                }`}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Projects = ({ isDark }) => {
  // Initialized with PROJECTS_DATA so UI looks good even without backend
  const [projects, setProjects] = useState(PROJECTS_DATA);


  return(
  <section id="projects" className={`py-32 transition-colors relative ${isDark ? 'bg-slate-900/30' : 'bg-slate-50/50'}`}>
    <div className="max-w-6xl mx-auto px-6">
      <div className="reveal mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className={`text-5xl font-black mb-6 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Featured Work</h2>
          <div className="w-20 h-2 bg-gradient-primary rounded-full"></div>
        </div>
        <a href="https://github.com/varshini-6996" target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-indigo-500 hover:text-indigo-600 font-bold text-lg transition-colors">
          See All Projects <ChevronRight size={20} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className={`reveal group flex flex-col h-full rounded-3xl overflow-hidden transition-all duration-300 border hover:-translate-y-2 hover:shadow-2xl ${
            isDark ? 'bg-slate-900 border-slate-800 hover:shadow-purple-500/10' : 'bg-white border-slate-200 hover:shadow-purple-500/10'
          }`}>
            <div className={`h-2 w-full bg-gradient-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
            <div className="p-8 flex flex-col h-full">
              <div className="flex justify-between items-start mb-8">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  isDark ? 'bg-slate-800 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white' : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white'
                }`}>
                  <Terminal size={28} />
                </div>
                <a href={project.githubLink} target="_blank" rel="noreferrer" className={`px-4 py-2 text-sm font-bold rounded-full transition-all ${isDark ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'}`}>
                  GitHub
                </a>
              </div>
              
              <h3 className={`text-2xl font-black mb-4 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{project.title}</h3>
              <p className={`mb-8 text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{project.description}</p>
              
              <div className="mb-8 flex-grow">
                <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-indigo-500">Key Features</h4>
                <ul className={`text-sm space-y-3 font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-gradient-primary shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`mb-8 p-5 rounded-2xl ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'}`}>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-2 text-purple-500">Role</h4>
                  <p className={`text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{project.role}</p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.techStack.map((tech, i) => (
                  <span key={i} className={`text-xs font-bold px-3 py-1.5 rounded-lg border uppercase tracking-wider ${
                    isDark ? 'bg-slate-950/50 text-indigo-300 border-slate-700' : 'bg-white text-indigo-600 border-slate-200 shadow-sm'
                  }`}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
};

const Experience = ({ isDark }) => (
  <section id="experience" className="py-32">
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid lg:grid-cols-3 gap-8">
        
        <div className={`reveal p-10 rounded-3xl border transition-all hover:shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-5 mb-10">
            <div className={`p-3 rounded-2xl ${isDark ? 'bg-slate-800 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
              <Zap size={28} />
            </div>
            <h3 className={`text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Hackathons</h3>
          </div>
          <div className="space-y-10">
            <div className="relative pl-8 border-l-2 border-indigo-200 dark:border-indigo-900/50">
              <div className="absolute w-4 h-4 bg-gradient-primary rounded-full -left-[9px] top-1.5 shadow-lg shadow-indigo-500/50"></div>
              <h4 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>Gen AI Exchange</h4>
              <p className={`text-sm mt-3 leading-relaxed font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Developed collaborative AI solutions to deal with real life scenarios.</p>
            </div>
            <div className="relative pl-8 border-l-2 border-indigo-200 dark:border-indigo-900/50">
              <div className="absolute w-4 h-4 bg-gradient-primary rounded-full -left-[9px] top-1.5 shadow-lg shadow-indigo-500/50"></div>
              <h4 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>Gen AI Forge</h4>
              <p className={`text-sm mt-3 leading-relaxed font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Improved my knowledege on AI API integration.</p>
            </div>
          </div>
        </div>

        <div className={`reveal p-10 rounded-3xl border transition-all hover:shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-5 mb-10">
             <div className={`p-3 rounded-2xl ${isDark ? 'bg-slate-800 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
              <Award size={28} />
            </div>
            <h3 className={`text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Certifications</h3>
          </div>
          <ul className="space-y-4">
            {[
              "Simplilearn — Java Programming",
              "Simplilearn — Python for Beginners",
              "Infosys — AI Fundamentals"
            ].map((cert, i) => (
              <li key={i} className={`flex items-start gap-4 p-5 rounded-2xl transition-colors ${isDark ? 'bg-slate-800/50 hover:bg-slate-800' : 'bg-slate-50 hover:bg-slate-100'}`}>
                <Star className="text-purple-500 shrink-0 mt-0.5" size={20} />
                <span className={`text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{cert}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`reveal p-10 rounded-3xl border transition-all hover:shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-5 mb-10">
            <div className={`p-3 rounded-2xl ${isDark ? 'bg-slate-800 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
              <Briefcase size={28} />
            </div>
            <h3 className={`text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Achievements</h3>
          </div>
          <ul className="space-y-4">
            {[
              "Solved upto level 500 problems on CodeChef",
              "Active problem solver on LeetCode",
              "Successful prototype deliveries for AI tasks"
            ].map((achieve, i) => (
              <li key={i} className={`flex items-start gap-4 p-5 rounded-2xl transition-colors ${isDark ? 'bg-slate-800/50 hover:bg-slate-800' : 'bg-slate-50 hover:bg-slate-100'}`}>
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-primary mt-1.5 shrink-0"></div>
                <span className={`text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{achieve}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  </section>
);

const Contact = ({ isDark }) => (
  <section id="contact" className={`py-32 transition-colors border-t relative overflow-hidden ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
    <div className={`absolute -right-40 -top-40 w-96 h-96 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 ${isDark ? 'bg-indigo-600' : 'bg-indigo-300'}`}></div>
    
    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <div className="reveal grid lg:grid-cols-5 gap-16">
          
        <div className="lg:col-span-2 flex flex-col justify-center">
          <h2 className={`text-5xl font-black mb-6 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Get In Touch</h2>
          <div className="w-20 h-2 bg-gradient-primary rounded-full mb-10"></div>
          <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} mb-12 text-lg leading-relaxed`}>
            Always looking for internship roles and AI collaborations. Let's build something meaningful together.
          </p>
          
          <div className="space-y-6">
            <a href="mailto:vunnnamvarshini@gmail.com" className="group flex items-center gap-6 p-4 rounded-2xl transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/50">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all bg-gradient-primary text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110`}>
                <Mail size={24} />
              </div>
              <span className={`text-lg font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>vunnnamvarshini@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/vunnam-varshini-8399bb3a0" target="_blank" rel="noreferrer" className="group flex items-center gap-6 p-4 rounded-2xl transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/50">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all bg-gradient-primary text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110`}>
                <FaLinkedin size={24} />
              </div>
              <span className={`text-lg font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>LinkedIn Profile</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className={`p-10 md:p-12 rounded-3xl border shadow-2xl ${isDark ? 'bg-slate-900/80 border-slate-800 shadow-black/50 glass-effect' : 'bg-white border-slate-200 shadow-indigo-500/5'}`}>
            <div className="flex items-center gap-4 mb-10">
                <MailPlus size={28} className="text-indigo-500" />
                <h3 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Direct Message</h3>
            </div>
            <form
  className="space-y-6"
  onSubmit={(e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  const subject = encodeURIComponent(`Portfolio Message from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  window.open(
    `https://mail.google.com/mail/?view=cm&fs=1&to=vunnnamvarshini@gmail.com&su=${subject}&body=${body}`,
    "_blank"
  );
}}
>
  <div className="grid md:grid-cols-2 gap-6">
    <input
      name="name"
      type="text"
      required
      placeholder="Name"
      className={`w-full px-6 py-4 rounded-2xl border-2 font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 ${
        isDark
          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
      }`}
    />

    <input
      name="email"
      type="email"
      required
      placeholder="Email"
      className={`w-full px-6 py-4 rounded-2xl border-2 font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 ${
        isDark
          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
      }`}
    />
  </div>

  <textarea
    name="message"
    required
    placeholder="Message"
    rows="5"
    className={`w-full px-6 py-4 rounded-2xl border-2 font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none ${
      isDark
        ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
    }`}
  ></textarea>

  <button className="w-full py-4 bg-gradient-primary text-white font-black text-lg rounded-2xl hover:shadow-lg hover:shadow-indigo-500/30 transition-all transform hover:-translate-y-1">
    Send Message
  </button>
</form>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = ({ isDark }) => (
  <footer className={`py-12 text-center transition-colors border-t ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex justify-center gap-8 mb-8">
        <a href="https://github.com/varshini-6996" className={`p-3 rounded-full transition-all ${isDark ? 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800' : 'bg-white text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 hover:shadow-md'}`}><FaGithub size={24} /></a>
        <a href="https://www.linkedin.com/in/vunnam-varshini-8399bb3a0" className={`p-3 rounded-full transition-all ${isDark ? 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800' : 'bg-white text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 hover:shadow-md'}`}><FaLinkedin size={24} /></a>
        <a href="mailto:vunnnamvarshini@gmail.com" className={`p-3 rounded-full transition-all ${isDark ? 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800' : 'bg-white text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 hover:shadow-md'}`}><Mail size={24} /></a>
      </div>
      <p className={`text-sm font-bold tracking-widest uppercase ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
        © {new Date().getFullYear()} Vunnam Varshini • Stanley College
      </p>
    </div>
  </footer>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isDark, setIsDark] = useState(false);

  useScrollReveal();

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = customStyles;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 bg-grid-pattern ${
      isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
    } selection:bg-indigo-500 selection:text-white`}>
      <Navbar activeSection={activeSection} isDark={isDark} toggleDark={() => setIsDark(!isDark)} />
      <main>
        <Hero isDark={isDark} />
        <About isDark={isDark} />
        <Skills isDark={isDark} />
        <Projects isDark={isDark} />
        <Experience isDark={isDark} />
        <Contact isDark={isDark} />
      </main>
      <Footer isDark={isDark} />
    </div>
  );
}