import { motion } from "motion/react";

interface HeaderProps {
  activeSection: string;
  scrollToSection: (section: string) => void;
}

export function Header({ activeSection, scrollToSection }: HeaderProps) {
  const navItems = [
    { label: "About Me", id: "about-me" },
    { label: "Resume", id: "resume" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#F5F1E8]/95 backdrop-blur-sm border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        <motion.button
          onClick={() => scrollToSection("about-me")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <span className="text-gray-900">Ashwin S</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500">Student</span>
        </motion.button>

        <nav className="flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index + 0.3 }}
              onClick={() => scrollToSection(item.id)}
              className={`transition-colors ${
                activeSection === item.id
                  ? "text-[#3B82F6]"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
