
import { useState } from "react";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState<"IN" | "UK">("IN");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter subscription:", email);
    toast({
      title: "Thanks for subscribing!",
      description: "You'll receive our monthly photography tips and updates.",
    });
    setEmail("");
  };

  const phoneMap = {
    IN: { label: "India", number: "+91 9167422006" },
    UK: { label: "UK", number: "+44 20 7946 0958" }, // replace with your UK number
  };

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/renu-poddar-00702810a/", label: "LinkedIn" },
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Book Session", href: "#booking" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-rose-400 mb-4">Renu Poddar</h3>
            <p className="text-gray-300 mb-6">
              A distinguished global educator with 28 years of experience in primary education across six countries. 
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Mail className="w-5 h-5 mr-3 text-rose-400" />
                <a
                  href="mailto:renupoddar1@gmail.com"
                  className="hover:text-rose-400 transition-colors duration-200"
                >
                  renupoddar1@gmail.com
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="w-5 h-5 mr-3 text-rose-400" />
                <a
                  href={`tel:${phoneMap[region].number.replace(/\s+/g, '')}`}
                  className="hover:text-rose-400 transition-colors duration-200"
                >
                  {phoneMap[region].number}
                </a>
                <select
                  aria-label="Select phone region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as "IN" | "UK")}
                  className="ml-3 bg-gray-800 border border-gray-700 text-white text-sm rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <option value="IN">India</option>
                  <option value="UK">UK</option>
                </select>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="w-5 h-5 mr-3 text-rose-400" />
                <span>Gurgaon, Haryana, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-rose-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Family Portraits</li>
              <li>Children Photography</li>
              <li>Newborn Sessions</li>
              <li>Maternity Photos</li>
              <li>Milestone Sessions</li>
              <li>Event Photography</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Stay Connected</h4>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for photography tips and special offers.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="mb-6">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3 rounded-l-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-700 px-6 py-3 rounded-r-xl transition-colors duration-200"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  target="_blank"
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:bg-rose-600 hover:text-white transition-colors duration-200"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-center md:text-left">
            © 2024 Renu Poddar Photography. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-rose-400 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-rose-400 transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;
