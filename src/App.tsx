import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Resume } from "./components/Resume";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Toaster } from "sonner";

function AppContent() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("about-me");

  const getActiveSection = () => {
    const pathMap: { [key: string]: string } = {
      "/": "about-me",
      "/resume": "resume",
      "/projects": "projects",
      "/contact": "contact",
    };
    return pathMap[location.pathname] || "about-me";
  };

  const handleNavigate = (sectionId: string) => {
    const pathMap: { [key: string]: string } = {
      "about-me": "/",
      "resume": "/resume",
      "projects": "/projects",
      "contact": "/contact",
    };
    window.location.href = pathMap[sectionId] || "/";
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8]">
      <Toaster position="top-center" richColors />
      <Header activeSection={getActiveSection()} scrollToSection={handleNavigate} />
      <main>
        <Routes>
          <Route path="/" element={<Hero scrollToSection={handleNavigate} />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
