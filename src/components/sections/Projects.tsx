'use client';

import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Stone Paper Scissors',
    description: 'A simple rock paper scissors game built with React and TypeScript.',
    technologies: ['React'],
    demoUrl: 'https://stone-paper-scissors-chi-nine.vercel.app/',
    githubUrl: 'https://github.com/sana11-work/stone-paper-scissors',
    image: '🎮'
  },
  {
    title: 'Todo App',
    description: 'A task management application with add, delete, and mark complete features.',
    technologies: ['React', 'Django'],
    demoUrl: '#',
    githubUrl: '#',
    image: '✅'
  },
  {
    title: 'Portfolio Website',
    description: 'My personal portfolio website built with Next.js and Tailwind CSS.',
    technologies: ['Next.js', 'Tailwind CSS'],
    demoUrl: '#',
    githubUrl: '#',
    image: '🌐'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-4 text-gray-800"
        >
          My Projects
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: 80 }}
          viewport={{ once: true }}
          className="h-1 bg-blue-600 mx-auto mb-12"
        ></motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="h-full flex flex-col">
                <div className="flex items-center justify-center h-32 bg-gray-50 border-b border-gray-200 text-6xl">
                  {project.image}
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 mb-4 flex-1">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-4 mt-auto">
                    <a href={project.demoUrl} className="flex items-center text-blue-600 hover:text-blue-800 transition-colors font-medium">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Demo
                    </a>
                    <a href={project.githubUrl} className="flex items-center text-gray-600 hover:text-gray-800 transition-colors font-medium">
                      <Github className="w-4 h-4 mr-1" />
                      Code
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}