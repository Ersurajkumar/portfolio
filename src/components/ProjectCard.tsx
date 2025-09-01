"use client";

import { motion } from "framer-motion";
import { Code, ExternalLink, Github, Globe } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  index: number;
}

export default function ProjectCard({ 
  title, 
  description, 
  tech, 
  image, 
  link, 
  index 
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="group relative"
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">
        {/* Project image/icon */}
        <div className="relative h-56 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ scale: 0.8, opacity: 0.7 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <Code className="w-20 h-20 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
          </motion.div>
          
          {/* Floating tech icons */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {tech.slice(0, 3).map((techItem, techIndex) => (
              <motion.div
                key={techIndex}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: techIndex * 0.1 }}
                className="absolute text-2xl"
                style={{
                  top: `${20 + techIndex * 20}%`,
                  left: `${20 + techIndex * 30}%`,
                  animationDelay: `${techIndex * 0.2}s`
                }}
              >
                {techItem === "React" && "⚛️"}
                {techItem === "Angular" && "🅰️"}
                {techItem === "Node.js" && "🟢"}
                {techItem === "MongoDB" && "🍃"}
                {techItem === "Express" && "🚀"}
                {techItem === "AWS" && "☁️"}
                {techItem === "Socket.io" && "🔌"}
                {techItem === "TypeScript" && "📘"}
                {!["React", "Angular", "Node.js", "MongoDB", "Express", "AWS", "Socket.io", "TypeScript"].includes(techItem) && "💻"}
              </motion.div>
            ))}
          </div>
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        
        {/* Project content */}
        <div className="p-8">
          <motion.h3 
            className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {title}
          </motion.h3>
          
          <motion.p 
            className="text-muted-foreground mb-6 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {description}
          </motion.p>
          
          {/* Technology tags */}
          <motion.div 
            className="flex flex-wrap gap-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {tech.map((techItem, techIndex) => (
              <motion.span
                key={techItem}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + techIndex * 0.1 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-primary font-medium rounded-full text-sm hover:from-primary/20 hover:to-accent/20 transition-all duration-300 hover:scale-105"
              >
                {techItem}
              </motion.span>
            ))}
          </motion.div>
          
          {/* Action buttons */}
          <motion.div 
            className="flex items-center justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.a
              href={link}
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors group/link"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              View Project 
              <ExternalLink className="w-4 h-4 group-hover/link:rotate-12 transition-transform duration-300" />
            </motion.a>
            
            <div className="flex space-x-3">
              <motion.a
                href="#"
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-primary hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                title="View Code"
              >
                <Github className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#"
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-accent hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                title="Live Demo"
              >
                <Globe className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
        
        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </motion.div>
  );
}
