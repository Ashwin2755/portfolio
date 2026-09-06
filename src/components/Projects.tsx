import { motion } from "motion/react";

export function Projects() {
  const projects = [
    {
      name: "Dayflow Human Resource Management System",
      role: "Full Stack Developer (React + Firebase)",
      description:
        "Dayflow is a Human Resource Management System for small-to-mid-size organizations that digitizes core HR operations. Employees can check in and out, apply for leave, and view their profile and payroll, while HR Admins manage the employee directory, review organization-wide attendance, approve or reject leave requests with comments, and control payroll structure across the team. Built with React and Firebase Authentication and Firestore, with role-based routing and access control, and deployed on Firebase Hosting.",
      image: "/hr.png",
    },
    {
      name: "Online Voting System",
      role: "Full Stack Developer(MERN Stack)",
      description:
        "Developed a secure online voting system for college use that allows students to vote digitally with role-based access for admins and voters. Implemented user authentication, candidate management, vote casting, and result calculation using MongoDB, Express.js, React, and Node.js. Built RESTful APIs and integrated the database to ensure vote integrity, data security, and accurate result generation.",
      image: "/voting-system.jpg",
    },
    {
      name: "Educational Chatbot System Pro (v7.0)",
      role: "Full Stack Developer (AI-Integrated Web Application)",
      description:
        "EduBot Pro is an intelligent AI-powered learningmember platform that transforms static study materials into interactive, personalized learning experiences. It enables students to chat with their own documents and receive highly accurate, context-aware responses using a production-grade RAG architecture. Features include Intelligent Model Orchestration with custom Model Router (Gemini 2.0 Flash, LLaMA 3.1, Mistral 7B), Advanced RAG System using LangChain and ChromaDB, Adaptive Learning Modes for personalized depth, SQLite-based response caching, and JWT authentication with SQLAlchemy. Built with FastAPI, Python, LangChain, ChromaDB, Gemini API, and OpenRouter.",
      image: "/image.png",
    },
    {
      name: "Gym Management System",
      role: "Frontend Developer",
      description:
        "Developed a Gym Management System to manage  registrations, trainer details, and membership plans through a clean and responsive web interface. Implemented frontend functionality using HTML, CSS, and JavaScript, and integrated MySQL for secure data storage and efficient record management. The system streamlines daily gym operations and improves administrative efficiency.",
      image:"/gym.png"
    },
    {
  name: "Personal Portfolio Website",
  role: "Full Stack Developer",
  description:
    "Independently designed and developed a modern personal portfolio website using React, TypeScript, and Vite to showcase projects, skills, and professional experience. Implemented a clean, responsive, component-based UI with smooth navigation across devices.",
  image: "/images.png"
}

  ];

  return (
    <section id="projects" className="py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-gray-900 mb-4">Projects</h2>
          <p className="text-gray-600 max-w-2xl">
            A showcase of my recent work and personal projects that demonstrate my technical
            skills and passion for creating innovative solutions.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
                <div className="md:col-span-3 p-8 flex flex-col justify-center">
                  <h3 className="text-gray-900 mb-2">{project.name}</h3>
                  <p className="text-[#3B82F6] mb-4">{project.role}</p>
                  <p className="text-gray-600 leading-relaxed mb-4">{project.description}</p>
                </div>

                <div className="md:col-span-2">
                  <div className="h-64 md:h-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
