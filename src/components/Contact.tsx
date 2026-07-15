import { motion } from "motion/react";
import { Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

// EmailJS Configuration
const EMAILJS_SERVICE_ID = "service_ash076";
const EMAILJS_TEMPLATE_ID = "template_jhrodgi";
const EMAILJS_PUBLIC_KEY = "qGGXyXjIQoVtOI7Yo";

export function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: `${formData.firstName} ${formData.lastName}`,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: "s.ashwinb.ecse@gmail.com",
        },
        EMAILJS_PUBLIC_KEY
      );
      
      // Show success toast
      toast.success("Message sent successfully!", {
        description: "Thank you for reaching out. I'll get back to you soon!",
        duration: 4000,
      });
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message", {
        description: "Please try again or email me directly at s.ashwinb.ecse@gmail.com",
        duration: 4000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 px-8 bg-[#F5F1E8]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-gray-900 text-center mb-8 text-lg"
        >
          Let's talk
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-sm p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-gray-600 mb-2 text-sm">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-300 focus:border-[#3B82F6] outline-none pb-2 transition-colors text-gray-900"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-gray-600 mb-2 text-sm">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-300 focus:border-[#3B82F6] outline-none pb-2 transition-colors text-gray-900"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-600 mb-2 text-sm">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border-b border-gray-300 focus:border-[#3B82F6] outline-none pb-2 transition-colors text-gray-900"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-gray-600 mb-2 text-sm">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full border-b border-gray-300 focus:border-[#3B82F6] outline-none pb-2 transition-colors text-gray-900"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-600 mb-2 text-sm">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={3}
                className="w-full border-b border-gray-300 focus:border-[#3B82F6] outline-none pb-2 resize-none transition-colors text-gray-900"
              />
            </div>

            <div className="flex justify-center pt-2">
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                className={`flex items-center gap-2 px-8 py-3 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-all hover:shadow-lg ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? "Sending..." : "Send"}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
