"use client";

import { motion } from "framer-motion";
import { Heart, Linkedin, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <p className="text-muted-foreground mb-4">
            © {currentYear} Suraj Kumar. All rights reserved.
          </p>
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            Built with{" "}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-500" />
            </motion.span>{" "}
            using Next.js & Framer Motion
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center space-x-6"
        >
          {[
            { icon: <Phone className="w-5 h-5" />, href: "tel:+919878948570", label: "Phone" },
            { icon: <Mail className="w-5 h-5" />, href: "mailto:sk837058@gmail.com", label: "Email" },
            { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com/in/suraj-kumar-554387158", label: "LinkedIn" }
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              className="text-muted-foreground hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.1,
                y: -2
              }}
              whileTap={{ scale: 0.9 }}
              title={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}
