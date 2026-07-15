import { motion } from "motion/react";
import { Code2, Database, Server, Lightbulb } from "lucide-react";

export function Skills() {
  const skills = [
    {
      icon: Code2,
      title: "Java Development",
      description: "Proficient in Java programming with strong OOP principles",
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Experience with Spring Boot, RESTful APIs, and microservices",
    },
    {
      icon: Database,
      title: "Database Management",
      description: "Skilled in SQL, MySQL, and database design",
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description: "Strong analytical skills and algorithmic thinking",
    },
  ];

  const interestedFields = [
    "App development (Beginner Level)",
    "Web Development",
    "Backend Development",
    "Database Management",
    "Designing",
  ];

  return (
    <section className="py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-12 mb-8"
        >
          <h2 className="text-gray-900 mb-8">Professional Skillset</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-[#3B82F6]" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-1">{skill.title}</h4>
                    <p className="text-gray-600">{skill.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-12"
        >
          <h3 className="text-gray-900 mb-6">Interested Fields</h3>
          <div className="flex flex-wrap gap-4">
            {interestedFields.map((field, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
                className="px-6 py-3 bg-[#DBEAFE] text-[#3B82F6] rounded-lg transition-all"
              >
                {field}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
