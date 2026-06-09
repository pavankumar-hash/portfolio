import React from "react";
import { useTheme } from "../context/Theme/ThemeContext";
import { Youtube } from "lucide-react";

const Footer = () => {
  const { theme } = useTheme();

  const isDark = theme === "dark";

  return (
    <footer
      className={`${isDark ? "bg-black border-blue-900/40" : "bg-white border-blue-100"
        } border-t transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h3
            className={`text-lg font-bold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent`}
          >
            Pavan Kumar
          </h3>

          <div className="flex items-center gap-3">
            <a
              href="https://www.shopify.com/partners" // ya apna portfolio / store link daal sakta hai
              target="_blank"
              rel="noopener noreferrer"
              className={`${isDark
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-green-600 hover:bg-green-700 text-white"
                } p-2 rounded-full transition-colors duration-300 flex items-center justify-center`}
              title="Shopify Developer - Pavan Kumar"
            >
              {/* Agar Shopify icon hai to use karo, warna generic icon */}
              <svg
                xmlns="https://cdn.shopify.com/b/shopify-brochure2-assets/817ae8e5b9a99616149526d7d41c38ce.svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M6.5 2L5 5v17l7 2 7-2V5l-1.5-3h-11zM12 4c1.1 0 2 .9 2 2v1h-4V6c0-1.1.9-2 2-2zm0 5c1.66 0 3 1.34 3 3v4h-6v-4c0-1.66 1.34-3 3-3z" />
              </svg>
            </a>
          </div>

          <p className={`${isDark ? "text-gray-500" : "text-gray-600"} text-sm`}>
            © {new Date().getFullYear()} Pavan Kumar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
