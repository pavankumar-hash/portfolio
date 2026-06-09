import React from "react";
import {
  Mail,
  Phone,
  GraduationCap,
  Github,
  Linkedin,
  Instagram,
  MessageCircle,
  Twitter,
  Facebook,
  Youtube,
} from "lucide-react";
import { useTheme } from "../context/Theme/ThemeContext";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "kumarp1372001@gmail.com](mailto:kumarp1372001@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "7652028068",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "B.Tech in Computer Engineering",
  },
];

const socials = [
  {
    icon: Github,
    label: "GitHub",
    link: "https://github.com/",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    link: "https://linkedin.com/",
  },
  {
    icon: Instagram,
    label: "Instagram",
    link: "https://instagram.com/",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    link: "https://wa.me/917652028068",
  },
  {
    icon: Twitter,
    label: "X (Twitter)",
    link: "https://x.com/",
  },
  {
    icon: Facebook,
    label: "Facebook",
    link: "https://facebook.com/",
  },
  {
    icon: Youtube,
    label: "YouTube",
    link: "https://youtube.com/",
  },
];

const Connect = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500 ${isDark
        ? "bg-black text-gray-300"
        : "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-gray-700"
        }`}
    >
      <div
        className={`max-w-5xl mx-auto rounded-3xl p-5 sm:p-8 lg:p-10 border shadow-2xl backdrop-blur-sm ${isDark
          ? "bg-blue-950/40 border-blue-900/40"
          : "bg-white/90 border-blue-100"
          }`}
      >
        {/* Profile Section */} <div className="flex flex-col items-center text-center"> <div className="relative mb-5"> <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl overflow-hidden border-4 border-blue-500 shadow-xl"> <img
          src="/pro1.jpg"
          alt="Pavan Kumar"
          className="w-full h-full object-cover"
        /> </div> </div>

          ```
          <h1
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"
              }`}
          >
            Connect with{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
              Pavan Kumar
            </span>
          </h1>

          <p
            className={`mt-3 text-sm sm:text-base max-w-2xl ${isDark ? "text-gray-400" : "text-gray-600"
              }`}
          >
            Full Stack Developer (MERN) | React.js | Node.js | Express.js |
            MongoDB | Shopify Developer
          </p>
        </div>

        {/* Contact Information */}
        <div className="mt-10 grid gap-4">
          {contacts.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className={`flex items-center gap-4 rounded-xl p-4 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${isDark
                ? "bg-blue-950/40 border-blue-900/40 hover:bg-blue-950"
                : "bg-white border-blue-100 hover:bg-blue-50"
                }`}
            >
              <div className="flex-shrink-0">
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>

              <div className="min-w-0">
                <p
                  className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                >
                  {label}
                </p>

                <p
                  className={`font-semibold break-all ${isDark ? "text-white" : "text-gray-800"
                    }`}
                >
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="mt-12">
          <h2
            className={`text-2xl font-bold text-center mb-6 ${isDark ? "text-white" : "text-gray-800"
              }`}
          >
            Find Me On
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {socials.map(({ icon: Icon, label, link }) => (
              <a
                key={label}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 rounded-xl p-4 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group ${isDark
                  ? "bg-blue-950/40 border-blue-900/40 hover:bg-blue-950"
                  : "bg-white border-blue-100 hover:bg-blue-50"
                  }`}
              >
                <Icon className="w-5 h-5 text-blue-600 group-hover:scale-125 transition-transform duration-300" />
                <span className="font-medium">{label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="mailto:kumarp1372001@gmail.com"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-center font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all duration-300 shadow-lg"
          >
            <Mail className="inline w-5 h-5 mr-2" />
            Send Email
          </a>

          <a
            href="https://wa.me/917652028068"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-center font-semibold border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white transition-all duration-300"
          >
            <MessageCircle className="inline w-5 h-5 mr-2" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>

  );
};

export default Connect;
