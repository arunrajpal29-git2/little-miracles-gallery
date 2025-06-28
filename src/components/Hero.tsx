
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone } from "lucide-react";

const Hero = () => {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-amber-50 to-green-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Hi, I'm <span className="text-green-600">Your Name</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Professional photographer specializing in capturing beautiful moments with children and families. 
              With over 10 years of experience, I create timeless memories that you'll treasure forever.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-green-600 text-white px-8 py-3 rounded-full hover:bg-green-700 transition-colors duration-200 font-semibold">
                View My Work
              </button>
              <button className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-full hover:bg-green-600 hover:text-white transition-colors duration-200 font-semibold">
                Book a Session
              </button>
            </div>

            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center text-gray-600">
                <Mail className="w-5 h-5 mr-2 text-green-600" />
                <span>hello@yourname.com</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Phone className="w-5 h-5 mr-2 text-green-600" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition-colors duration-200 shadow-md hover:shadow-lg"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="w-full max-w-md mx-auto">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-green-200 to-emerald-200 p-8 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=500&h=500&fit=crop&crop=face"
                  alt="Professional headshot"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                10+ Years
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
