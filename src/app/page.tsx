"use client";

import { motion } from "framer-motion";
import { 
  Code, 
  Database, 
  Globe
} from "lucide-react";
import { useState, useEffect } from "react";
import SkillProgress from "@/components/SkillProgress";
import ProjectCard from "@/components/ProjectCard";
import StatsCard from "@/components/StatsCard";
import IconCard from "@/components/IconCard";
import ContactInfo from "@/components/ContactInfo";
import ContactForm from "@/components/ContactForm";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import Education from "@/components/Education";
import Footer from "@/components/Footer";

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0);

  const sections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" }
  ];

  const skills = [
    { name: "Angular", icon: "🅰️", level: 90 },
    { name: "React", icon: "⚛️", level: 85 },
    { name: "Node.js", icon: "🟢", level: 90 },
    { name: "MongoDB", icon: "🍃", level: 85 },
    { name: "Express.js", icon: "🚀", level: 90 },
    { name: "TypeScript", icon: "📘", level: 85 },
    { name: "Socket.io", icon: "🔌", level: 80 },
    { name: "AWS", icon: "☁️", level: 75 }
  ];

  const projects = [
    {
      title: "BotPenguin - Chatbot SaaS",
      description: "Complete subscription management system with Razorpay/Stripe integration, managing 100,000+ users. Built chatbot flows and messenger modules using React and Angular.",
      tech: ["Angular", "React", "Node.js", "MongoDB", "Socket.io", "AWS"],
      image: "/api/placeholder/400/250",
      link: "#"
    },
    {
      title: "Subscription Management System",
      description: "Designed and implemented subscription module with automated renewal workflows using cron jobs for seamless transactions.",
      tech: ["Node.js", "Express", "MongoDB", "Razorpay", "Stripe", "Cron Jobs"],
      image: "/api/placeholder/400/250",
      link: "#"
    },
    {
      title: "Canvas Editor & Messenger",
      description: "Developed React-based canvas editor for chatbot flows and messenger module for customer interactions using various social media APIs.",
      tech: ["React", "Facebook API", "WhatsApp API", "Telegram API", "Instagram API"],
      image: "/api/placeholder/400/250",
      link: "#"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      sections.forEach((section, index) => {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(index);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      {/* Navigation */}
      <Navigation
        sections={sections}
        currentSection={currentSection}
        scrollToSection={scrollToSection}
      />

      {/* Hero Section */}
      <HeroSection scrollToSection={scrollToSection} />

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-blue-50/50 dark:from-slate-800/50 dark:to-blue-900/50"></div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-white/20 dark:to-slate-800/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-2 rounded-full border border-primary/20 mb-6">
              <span className="text-primary font-medium">About Me</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              Crafting Digital Experiences
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Dedicated MEAN stack developer with 3.5 years of experience in developing robust and scalable web applications. 
              Proficient in writing server-side logic, implementing security measures, and optimizing application performance. 
              Strong team player with excellent problem-solving skills and a proactive approach to delivering high-quality software solutions.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-8">
                <IconCard
                  icon={<Code className="w-7 h-7 text-primary" />}
                  title="Frontend Development"
                  description="Building responsive and interactive user interfaces with Angular, React, TypeScript, and modern CSS frameworks like Tailwind CSS and Bootstrap."
                  color="bg-primary/10"
                  delay={0}
                />
                
                <IconCard
                  icon={<Database className="w-7 h-7 text-accent" />}
                  title="Backend Development"
                  description="Creating robust APIs and server-side logic with Node.js, Express.js, MongoDB, and Socket.io for real-time applications."
                  color="bg-accent/10"
                  delay={0.1}
                />
                
                <IconCard
                  icon={<Globe className="w-7 h-7 text-green-500" />}
                  title="DevOps & Cloud"
                  description="Deploying and managing applications using AWS EC2, S3, Lambda, Docker, and implementing CI/CD pipelines for seamless delivery."
                  color="bg-green-500/10"
                  delay={0.2}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-green-500/20 rounded-3xl blur-3xl"></div>
                <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-10 rounded-3xl border border-white/20 shadow-2xl">
                  <div className="space-y-6">
                    <StatsCard label="Experience" value="3+ Years" delay={0} />
                    <StatsCard label="Users Managed" value="100,000+" delay={0.1} />
                    <StatsCard label="Technologies" value="15+" delay={0.2} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-pink-50/50 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20"></div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-blue-50/50 dark:to-blue-900/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 px-4 py-2 rounded-full border border-blue-500/20 mb-6">
              <span className="text-blue-600 dark:text-blue-400 font-medium">Technical Skills</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My technical expertise spans across modern web development technologies and cloud platforms
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <SkillProgress
                key={skill.name}
                name={skill.name}
                icon={skill.icon}
                level={skill.level}
                color={index % 2 === 0 ? "from-primary to-accent" : "from-accent to-green-500"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 via-blue-50/50 to-indigo-50/50 dark:from-green-900/20 dark:via-blue-900/20 dark:to-indigo-900/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500/10 to-blue-500/10 px-4 py-2 rounded-full border border-green-500/20 mb-6">
              <span className="text-green-600 dark:text-green-400 font-medium">Work Experience</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Professional Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My journey in software development and the companies I've worked with
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl p-10">
              <div className="flex items-start space-x-8">
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 p-6 rounded-2xl">
                  <Code className="w-10 h-10 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">MEAN-Stack Developer</h3>
                    <span className="text-muted-foreground text-lg font-medium bg-white/50 dark:bg-slate-700/50 px-4 py-2 rounded-full">July 2022 - Present</span>
                  </div>
                  <h4 className="text-2xl font-semibold mb-6 text-foreground">Relinns Technologies</h4>
                  
                  <div className="space-y-6 text-muted-foreground">
                    <div className="space-y-3">
                      <h5 className="font-semibold text-foreground text-lg">Backend Development:</h5>
                      <p className="leading-relaxed">Developed and optimized scalable backend systems using Node.js, Express.js, and Socket.io.</p>
                    </div>
                    
                    <div className="space-y-3">
                      <h5 className="font-semibold text-foreground text-lg">Subscription Management:</h5>
                      <p className="leading-relaxed">Designed and implemented the complete subscription module with Razorpay and Stripe payment gateways, including automated renewal workflows using cron jobs for seamless transactions.</p>
                    </div>
                    
                    <div className="space-y-3">
                      <h5 className="font-semibold text-foreground text-lg">Database Optimization:</h5>
                      <p className="leading-relaxed">Wrote highly efficient MongoDB queries to manage and scale a user base of 100,000+ customers.</p>
                    </div>
                    
                    <div className="space-y-3">
                      <h5 className="font-semibold text-foreground text-lg">Frontend Development:</h5>
                      <p className="leading-relaxed">Built and maintained key UI components using Angular and React, including subscription section, home page, canvas editor for chatbot flows, and messenger module for customer interactions.</p>
                    </div>
                    
                    <div className="space-y-3">
                      <h5 className="font-semibold text-foreground text-lg">Team Collaboration:</h5>
                      <p className="leading-relaxed">Delivered reusable components to streamline development across the platform and enhance overall productivity.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <Education />

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-pink-50/50 to-red-50/50 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-red-900/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-4 py-2 rounded-full border border-purple-500/20 mb-6">
              <span className="text-purple-600 dark:text-purple-400 font-medium">Portfolio</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Here are some of my recent projects that showcase my skills and expertise
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tech={project.tech}
                image={project.image}
                link={project.link}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-blue-50/50 to-cyan-50/50 dark:from-indigo-900/20 dark:via-blue-900/20 dark:to-cyan-900/20"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-500/10 to-blue-500/10 px-4 py-2 rounded-full border border-indigo-500/20 mb-6">
              <span className="text-indigo-600 dark:text-indigo-400 font-medium">Get In Touch</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              I'm always interested in new opportunities and exciting projects.
              Let's discuss how we can work together!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-blue-500/10 to-cyan-500/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl p-10">
              <div className="grid lg:grid-cols-2 gap-12">
                <ContactInfo delay={0} />
                
                <div>
                  <h3 className="text-2xl font-semibold mb-6 text-foreground">Send Message</h3>
                  <ContactForm />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
