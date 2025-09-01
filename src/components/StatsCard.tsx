"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface StatsCardProps {
  label: string;
  value: string;
  delay: number;
}

export default function StatsCard({ label, value, delay }: StatsCardProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById(`stats-${label}`);
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [label]);

  useEffect(() => {
    if (isVisible) {
      const numericValue = parseInt(value.replace(/\D/g, ""));
      const duration = 2000;
      const increment = numericValue / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isVisible, value]);

  return (
    <motion.div
      id={`stats-${label}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="flex items-center justify-between p-4"
    >
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
      <motion.span
        className="text-2xl font-bold text-primary"
        initial={{ scale: 0.8 }}
        animate={{ scale: isVisible ? 1 : 0.8 }}
        transition={{ duration: 0.3, delay: delay + 0.5 }}
      >
        {count}
        {value.includes("+") && "+"}
        {value.includes("Years") && " Years"}
      </motion.span>
    </motion.div>
  );
}
