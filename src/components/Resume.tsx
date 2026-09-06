import { motion } from "motion/react";
import { Download } from "lucide-react";

export function Resume() {
  const handleDownloadCertificate = (certificateHref: string, downloadName: string) => {
    const link = document.createElement('a');
    link.href = certificateHref;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Ashwin_S_Resume(HR).pdf';
    link.download = 'Ashwin_S_Resume(HR).pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const education = [
    {
      year: "2023 - 2027",
      degree: "Bachelor of Engineering in Computer Science",
      institution: "Nandha Engineering College",
      location: "Tamil Nadu, India",
    },
    {
      year: "2021 - 2023",
      degree: "HSC",
      institution: "VIDHYAA VIKAS MATRICULATION HIGHER SECONDARY SCHOOL",
      location: "Tiruppur, India",
    },
    {
      year: "2020 - 2021",
      degree: "SSLC",
      institution: "VIDHYAA VIKAS MATRICULATION HIGHER SECONDARY SCHOOL",
      location: "Tiruppur, India",
    },
  ];

  const internships = [
    {
      year: "2024",
      title: "Data Analyst Internship",
      company: "Elrafact Technology Solutions:",
      description: "I completed my internship as a Data Analyst at Elrafact Technology, where I worked on collecting, cleaning, and analyzing data to support business insights. I used tools like Excel, Python, and Power BI to create simple reports and dashboards.",
      additionalInfo: "During this time, I also built a PDF Parser Chatbot that can extract and summarize information from PDF files, making data easier to access and use.",
      certificateAvailable: true,
      certificateHref: "/certificate-elrafact.pdf",
      certificateDownloadName: "certificate-elrafact.pdf",
    },
     {
    year: "2025",
    title: "Full Stack Development Internship",
    company: "Elrafact Technology Solutions:",
    description:
      "Full Stack Development Intern – Elrafact Technology Solutions Worked on designing and developing a Medical Representative Management System, a complete web application to manage medical representatives, doctors, attendance, and visit reports. Contributed to both frontend and backend development using HTML, CSS, JavaScript, React, Java, Spring Boot, and PostgreSQL. Implemented RESTful APIs, user authentication, CRUD operations, role-based access control, and database integration, gaining hands-on experience in building scalable real-world applications.",
    certificateAvailable: true,
    certificateHref: "/Elrafact_Technology_Certificate%20intern%202.pdf",
    certificateDownloadName: "Elrafact_Technology_Certificate intern 2.pdf",
  },
];


  return (
    <section id="resume" className="py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gray-900"
          >
            Resume
          </motion.h2>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onClick={handleDownloadCV}
            className="flex items-center gap-2 px-8 py-3 bg-white text-red-600 rounded-lg hover:bg-red-50 transition-all hover:shadow-lg hover:scale-105 font-semibold border-2 border-red-600"
          >
            <Download className="w-5 h-5" />
            Download CV
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Education Section */}
            {education.map((item, index) => (
              <motion.div
                key={`edu-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="md:col-span-1">
                    <p className="text-[#3B82F6]">{item.year}</p>
                  </div>

                  <div className="md:col-span-3">
                    <h3 className="text-gray-900 mb-2">{item.degree}</h3>
                    <p className="text-gray-700 mb-1">{item.institution}</p>
                    <p className="text-gray-500 mb-4">{item.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Internship Title */}
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gray-900 text-2xl font-semibold mt-8"
            >
              Internship
            </motion.h3>

            {/* Internship Section */}
            {internships.map((item, index) => (
              <motion.div
                key={`intern-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="md:col-span-1">
                    <p className="text-[#3B82F6]">{item.year}</p>
                  </div>

                  <div className="md:col-span-3">
                    <h3 className="text-gray-900 text-lg font-semibold mb-1">{item.title}</h3>
                    <p className="text-gray-700 font-medium mb-1">{item.company}</p>
                    <p className="text-gray-600 leading-relaxed mb-4">{item.description}</p>
                    <p className="text-gray-600 leading-relaxed mb-6">{item.additionalInfo}</p>
                    
                    {item.certificateAvailable && (
                      <motion.button
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        onClick={() => handleDownloadCertificate(item.certificateHref, item.certificateDownloadName)}
                        className="flex items-center gap-2 px-8 py-3 bg-white text-red-600 rounded-lg hover:bg-red-50 transition-all hover:shadow-lg hover:scale-105 font-semibold w-full md:w-auto justify-center md:justify-start border-2 border-red-600"
                      >
                        <Download className="w-5 h-5" />
                        Download Certificate
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <aside className="lg:col-span-1 h-fit lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-gray-900 text-xl font-semibold mb-6">Skills</h3>

              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-6">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Programming Languages</p>
                  <ul className="space-y-2">
                    <li className="text-gray-700 font-medium">➤ Java</li>
                    <li className="text-gray-700 font-medium">➤ Python</li>
                     <li className="text-gray-700 font-medium">➤ React</li>
                      <li className="text-gray-700 font-medium">➤ Html</li>
                       <li className="text-gray-700 font-medium">➤ Css</li>
                        <li className="text-gray-700 font-medium">➤ JavaScript</li>
                  </ul>
                </div>

                <div className="border-b border-gray-100 pb-6">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Databases</p>
                  <ul className="space-y-2">
                    <li className="text-gray-700 font-medium">➤ MYSQL</li>
                    <li className="text-gray-700 font-medium">➤ Mongo DB</li>
                    <li className="text-gray-700 font-medium">➤ Firebase</li>
                  </ul>
                </div>

                <div className="border-b border-gray-100 pb-6">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Version Control</p>
                  <ul className="space-y-2">
                    <li className="text-gray-700 font-medium">➤ Github</li>
                    <li className="text-gray-700 font-medium">➤ PowerBi</li>
                    <li className="text-gray-700 font-medium">➤ Visual Studio</li>
                    <li className="text-gray-700 font-medium">➤ Antigravity</li>
                    <li className="text-gray-700 font-medium">➤ Figma Ai</li>
                    <li className="text-gray-700 font-medium">➤ Jupiter</li>
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Core Skills</p>
                  <ul className="space-y-2">
                    <li className="text-gray-700 font-medium">✓ Problem-Solving</li>
                    <li className="text-gray-700 font-medium">✓ Debugging</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}
