
import { useState } from "react";
import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
const Hero = () => {
  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/renu-poddar-00702810a/", label: "LinkedIn" },
  ];

  const [region, setRegion] = useState<"IN" | "UK">("IN");
  const phoneMap = {
    IN: { label: "India", number: "+91 9167422006" },
    UK: { label: "UK", number: "+44 20 7946 0958" }, // replace with your UK number
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-rose-50 to-pink-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Hi, I'm <span className="text-rose-600">Renu Poddar</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              A distinguished global educator with 28 years of experience in primary education across six countries. 
              I've taught in the US, UK, China, Singapore, Thailand, and India, bringing diverse perspectives and proven 
              strategies to help children thrive academically and personally.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                onClick={() => scrollToSection("#portfolio")}
                className="bg-rose-600 text-white px-6 sm:px-8 py-3 rounded-full hover:bg-rose-700 transition-colors duration-200 font-semibold"
              >
                View My Work
              </button>
              <button 
                onClick={() => scrollToSection("#booking")}
                className="border-2 border-rose-600 text-rose-600 px-6 sm:px-8 py-3 rounded-full hover:bg-rose-600 hover:text-white transition-colors duration-200 font-semibold"
              >
                Book a Session
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-4 sm:space-y-0 mb-8">
              <div className="flex items-center text-gray-600">
                <Mail className="w-5 h-5 mr-2 text-rose-600 flex-shrink-0" />
                <a
                  href="mailto:renupoddar1@gmail.com"
                  className="underline underline-offset-2 hover:text-rose-600 transition-colors duration-200 text-sm sm:text-base break-all"
                >
                  renupoddar1@gmail.com
                </a>
              </div>
              <div className="flex items-center text-gray-600">
                <Phone className="w-5 h-5 mr-2 text-rose-600 flex-shrink-0" />
                <a
                  href={`tel:${phoneMap[region].number.replace(/\s+/g, '')}`}
                  className="underline underline-offset-2 text-sm sm:text-base"
                >
                  {phoneMap[region].number}
                </a>
                <select
                  aria-label="Select phone region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as "IN" | "UK")}
                  className="ml-2 sm:ml-3 bg-white border border-gray-200 text-xs sm:text-sm rounded-md px-1 sm:px-2 py-1 focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <option value="IN">India</option>
                  <option value="UK">UK</option>
                </select>
              </div>
            </div>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  target="_blank"
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center text-rose-600 hover:bg-rose-600 hover:text-white transition-colors duration-200 shadow-md hover:shadow-lg"
                >
                  <social.icon size={18} className="sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in mt-8 lg:mt-0">
            <div className="w-full max-w-sm sm:max-w-md mx-auto">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-rose-200 to-pink-200 p-4 sm:p-8 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=500&h=500&fit=crop&crop=face"
                  alt="Professional headshot"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-20 h-20 sm:w-24 sm:h-24 bg-rose-600 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-lg shadow-lg">
                28+ Years
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
