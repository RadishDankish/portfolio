import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} {personalInfo.fullName}. 
        </p>
        
      </div>
    </footer>
  );
}
