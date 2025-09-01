"use client";

import { motion } from "framer-motion";

interface SkillProgressProps {
  name: string;
  icon: string;
  level: number;
  color?: string;
}

export default function SkillProgress({ 
  name, 
  icon, 
  level, 
  color = "from-primary to-accent" 
}: SkillProgressProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-8 rounded-2xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
        <div className="text-center">
          <motion.div 
            className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300"
            whileHover={{ rotate: 5 }}
          >
            {icon}
          </motion.div>
          <h3 className="font-bold text-lg mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
            {name}
          </h3>
          
          <div className="relative mb-4">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${level}%` }}
                transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                viewport={{ once: true }}
                className={`h-full rounded-full skill-bar relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full"></div>
              </motion.div>
            </div>
            
            {/* Skill level indicator */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              viewport={{ once: true }}
              className="absolute -top-2 -right-2 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg"
            >
              {level}%
            </motion.div>
          </div>
          
          {/* Skill description based on level */}
          <div className="text-sm text-muted-foreground">
            {level >= 90 && "Expert Level"}
            {level >= 80 && level < 90 && "Advanced Level"}
            {level >= 70 && level < 80 && "Intermediate Level"}
            {level >= 60 && level < 70 && "Basic Level"}
            {level < 60 && "Learning"}
          </div>
          
          {/* Hover effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      </div>
    </motion.div>
  );
}
