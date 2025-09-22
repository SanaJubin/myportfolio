'use client';

import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-white">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-32 h-32 mx-auto mb-8 rounded-full border-4 border-blue-600 p-1 flex items-center justify-center"
          >
            {/* Option 1: If you have a profile image */}
            <img
              src="/profile.jpg" // Replace with your image path
              alt="Profile"
              className="w-full h-full object-cover rounded-full"
              onError={(e) => {
  (e.currentTarget as HTMLImageElement).style.display = 'none';
  const fallback = (e.currentTarget as HTMLImageElement).nextElementSibling as HTMLElement;
  if (fallback) fallback.style.display = 'flex';
}}
            />
            
            {/* Option 2: Fallback emoji (shown if image fails to load) */}
            <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center text-4xl hidden">
              👨‍💻
            </div>
          </motion.div>

          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-4 text-gray-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Hi, I'm <span className="text-blue-600"> Sana</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Beginner Full Stack Developer
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button onClick={() => scrollToSection('projects')}>
              View Projects
            </Button>
            <Button variant="secondary" onClick={() => scrollToSection('contact')}>
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
            onClick={() => scrollToSection('about')}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="w-8 h-8 text-gray-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}