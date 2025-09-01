"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
}

export default function AnimatedButton({ 
  children, 
  variant = "primary", 
  onClick, 
  className = "",
  icon 
}: AnimatedButtonProps) {
  const baseClasses = "px-8 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 justify-center";
  
  const variantClasses = {
    primary: "bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl",
    secondary: "border border-primary text-primary hover:bg-primary hover:text-white shadow-lg hover:shadow-xl"
  };

  return (
    <motion.button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      whileHover={{ 
        scale: 1.05,
        y: -2
      }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
      {icon && (
        <motion.div
          initial={{ x: 0 }}
          whileHover={{ x: 3 }}
          transition={{ duration: 0.2 }}
        >
          {icon}
        </motion.div>
      )}
    </motion.button>
  );
}
