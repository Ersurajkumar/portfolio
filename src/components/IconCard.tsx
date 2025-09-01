"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface IconCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  color: string;
  delay: number;
}

export default function IconCard({ icon, title, description, color, delay }: IconCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      className="flex items-start space-x-4 group"
    >
      <motion.div
        className={`p-3 rounded-lg ${color} transition-all duration-300 group-hover:scale-110`}
        whileHover={{ rotate: 5 }}
      >
        {icon}
      </motion.div>
      <div>
        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
