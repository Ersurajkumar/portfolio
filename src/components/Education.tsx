"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50/50 via-orange-50/50 to-red-50/50 dark:from-yellow-900/20 dark:via-orange-900/20 dark:to-red-900/20"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 px-4 py-2 rounded-full border border-yellow-500/20 mb-6">
            <span className="text-yellow-600 dark:text-yellow-400 font-medium">Education</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
            Academic Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My academic background and achievements that shaped my technical foundation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-red-500/10 rounded-3xl blur-3xl"></div>
          <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl p-10">
            <div className="flex items-start space-x-8">
              <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 p-6 rounded-2xl">
                <GraduationCap className="w-10 h-10 text-yellow-600" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">B Tech in Computer Science and Engineering</h3>
                  <span className="text-muted-foreground text-lg font-medium bg-white/50 dark:bg-slate-700/50 px-4 py-2 rounded-full">June 2018 - Jan 2022</span>
                </div>
                <h4 className="text-2xl font-semibold mb-4 text-foreground">Khalsa College of Engineering and Technology</h4>
                
                <div className="flex items-center space-x-2 text-muted-foreground mb-6">
                  <MapPin className="w-4 h-4" />
                  <span>Amritsar, Punjab 143001</span>
                </div>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 px-6 py-3 rounded-full">
                    <Award className="w-6 h-6 text-yellow-500" />
                    <span className="font-semibold text-foreground">SGPA:</span>
                    <span className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">8.4/10</span>
                  </div>
                </div>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Graduated with distinction in Computer Science and Engineering. 
                  Developed strong foundation in programming, algorithms, data structures, 
                  and software engineering principles that continue to drive my professional work.
                  The curriculum provided comprehensive knowledge in both theoretical concepts 
                  and practical applications, preparing me for real-world software development challenges.
                </p>
                
                {/* Key subjects */}
                <div className="mt-8">
                  <h5 className="font-semibold text-foreground text-lg mb-4">Key Areas of Study:</h5>
                  <div className="flex flex-wrap gap-3">
                    {[
                      "Data Structures & Algorithms",
                      "Database Management Systems",
                      "Computer Networks",
                      "Software Engineering",
                      "Object-Oriented Programming",
                      "Web Technologies"
                    ].map((subject, index) => (
                      <motion.span
                        key={subject}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="px-4 py-2 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-full text-sm font-medium text-foreground"
                      >
                        {subject}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
