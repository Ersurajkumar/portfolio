"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, MapPin } from "lucide-react";

interface ContactInfoProps {
  delay: number;
}

export default function ContactInfo({ delay }: ContactInfoProps) {
  const contactItems = [
    {
      icon: <Phone className="w-5 h-5 text-primary" />,
      text: "+91-9878948570",
      href: "tel:+919878948570"
    },
    {
      icon: <Mail className="w-5 h-5 text-primary" />,
      text: "sk837058@gmail.com",
      href: "mailto:sk837058@gmail.com"
    },
    {
      icon: <Linkedin className="w-5 h-5 text-primary" />,
      text: "linkedin.com/in/suraj-kumar-554387158",
      href: "https://linkedin.com/in/suraj-kumar-554387158"
    },
    {
      icon: <MapPin className="w-5 h-5 text-primary" />,
      text: "Amritsar, Punjab 143001",
      href: "#"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
      <div className="space-y-4">
        {contactItems.map((item, index) => (
          <motion.a
            key={index}
            href={item.href}
            className="flex items-center space-x-3 group hover:text-primary transition-colors"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: delay + index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ x: 5 }}
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.2 }}
            >
              {item.icon}
            </motion.div>
            <span className="group-hover:underline">{item.text}</span>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}
