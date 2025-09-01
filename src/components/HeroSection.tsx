"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles, Code, Database, Globe } from "lucide-react";
import FloatingParticles from "./FloatingParticles";
import TypewriterText from "./TypewriterText";
import AnimatedButton from "./AnimatedButton";

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void;
}

export default function HeroSection({ scrollToSection }: HeroSectionProps) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Enhanced background with multiple layers */}
      <div className="absolute inset-0 gradient-bg-hero opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20"></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-xl floating"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-accent/20 to-pink-500/20 rounded-full blur-xl floating" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-xl floating" style={{ animationDelay: '2s' }}></div>
      
      <FloatingParticles />
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center mb-6"
        >
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-white/80">Available for new opportunities</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <TypewriterText text="Hi, I'm " speed={100} className="text-white" />
            <TypewriterText text="Suraj Kumar" speed={100} delay={800} className="gradient-text-hero" />
          </h1>
          
          <div className="flex justify-center mb-6">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20"
            >
              <Code className="w-5 h-5 text-primary" />
              <span className="text-white/90 font-medium">MEAN Stack</span>
              <div className="w-1 h-1 bg-white/50 rounded-full"></div>
              <Database className="w-5 h-5 text-accent" />
              <span className="text-white/90 font-medium">MERN Stack</span>
              <div className="w-1 h-1 bg-white/50 rounded-full"></div>
              <Globe className="w-5 h-5 text-green-400" />
              <span className="text-white/90 font-medium">Full Stack</span>
            </motion.div>
          </div>
          
          <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            <TypewriterText text="Dedicated developer with " speed={50} delay={2000} />
            <TypewriterText text="3.5+ years" speed={50} delay={3500} className="font-semibold text-yellow-400" />
            <TypewriterText text=" of experience building " speed={50} delay={4000} />
            <TypewriterText text="scalable web applications" speed={50} delay={4500} className="font-semibold text-cyan-400" />
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        >
          <AnimatedButton 
            variant="primary" 
            icon={<ArrowRight className="w-5 h-5" />}
            onClick={() => scrollToSection("projects")}
            className="btn-modern glow"
          >
            View My Work
          </AnimatedButton>
          <AnimatedButton 
            variant="secondary"
            className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:border-white/30"
          >
            Download CV
          </AnimatedButton>
        </motion.div>

        {/* Enhanced contact icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex justify-center space-x-8"
        >
          {[
            { icon: "📱", href: "tel:+919878948570", delay: 0.6, label: "Phone" },
            { icon: "📧", href: "mailto:sk837058@gmail.com", delay: 0.7, label: "Email" },
            { icon: "💼", href: "https://linkedin.com/in/suraj-kumar-554387158", delay: 0.8, label: "LinkedIn" }
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              className="group relative p-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 text-2xl hover:scale-110"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: social.delay }}
              whileHover={{ 
                y: -5,
                rotate: 5
              }}
              whileTap={{ scale: 0.9 }}
              title={social.label}
            >
              {social.icon}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.a>
          ))}
        </motion.div>
      </div>
      
      {/* Enhanced scroll indicator */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-white/60 text-sm font-medium">Scroll to explore</span>
          <ChevronDown className="w-6 h-6 text-white/60" />
        </div>
      </motion.div>
    </section>
  );
}
