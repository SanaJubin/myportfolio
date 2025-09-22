import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-8">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          {[
            { icon: Github, url: 'https://github.com/SanaJubin', label: 'GitHub' },
            { icon: Linkedin, url: 'https://linkedin.com/in/SanaJubin.M.T', label: 'LinkedIn' },
            { icon: Mail, url: 'mailto:jubinmtsana@gmail.com', label: 'Email' }
          ].map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white border border-gray-200 hover:border-blue-600 hover:text-blue-600 transition-all"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
        <p className="text-gray-600">&copy; {currentYear} SanaJubin. All rights reserved.</p>
      </div>
    </footer>
  );
}