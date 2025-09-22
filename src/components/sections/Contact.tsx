'use client';

import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'jubinmtsana@gmail.com',
      url: 'mailto:jubinmtsana@gmail.com'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/SanaJubin',
      url: 'https://github.com/SanaJubin'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/SanaJubin.M.T',
      url: 'https://linkedin.com/in/SanaJubin.M.T'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-4 text-gray-800"
        >
          Contact Me
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: 80 }}
          viewport={{ once: true }}
          className="h-1 bg-blue-600 mx-auto mb-12"
        ></motion.div>

        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 text-center mb-8"
            >
              Feel free to reach out if you&apos;re looking for a developer, have a question, or just want to connect.
            </motion.p>

            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.label}
                  href={method.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center p-4 rounded-lg border border-gray-200 hover:border-blue-600 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                    <method.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-800">{method.label}</div>
                    <div className="text-gray-600">{method.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}