import { motion } from "motion/react";
import { Linkedin, Github, Instagram, Mail, Code2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-6 px-8 bg-[#F5F1E8] mt-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-row flex-wrap items-center justify-center gap-8"
        >
          <p className="text-gray-600 text-sm">© 2025 by Ashwin S. All rights reserved.</p>

          <div className="flex items-center gap-8">
            <a
              href="mailto:s.ashwin07609@gmail.com"
              className="text-gray-600 hover:text-[#3B82F6] transition-colors flex items-center gap-2 text-sm"
            >
              <Mail className="w-4 h-4" />
              s.ashwin07609@gmail.com
            </a>

            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/s-ashwin-103b632a2/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 hover:bg-[#3B82F6] hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Ashwin2755"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 hover:bg-[#3B82F6] hover:text-white transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/ashwin_reddy_007/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 hover:bg-[#3B82F6] hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://leetcode.com/u/Ashwin-076/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 hover:bg-[#3B82F6] hover:text-white transition-all"
              >
                <Code2 className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
