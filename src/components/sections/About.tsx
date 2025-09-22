'use client';

import { motion } from 'framer-motion';
import Card from '../ui/Card';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-4 text-gray-800"
        >
          About Me
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: 80 }}
          viewport={{ once: true }}
          className="h-1 bg-blue-600 mx-auto mb-12"
        ></motion.div>

        <div className="max-w-3xl mx-auto">
          <Card className="p-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 leading-relaxed mb-6"
            >
              I&apos;m a passionate beginner full-stack developer currently learning and building projects with modern technologies. 
              I enjoy creating web applications that are both functional and user-friendly.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              When I&apos;m not coding, I love learning new technologies, contributing to open-source projects, 
              and exploring the latest trends in web development.
            </motion.p>
          </Card>
        </div>
      </div>
    </section>
  );
}