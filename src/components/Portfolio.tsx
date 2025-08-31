import { BookOpen, Users, Heart, GraduationCap, Award, Star } from "lucide-react";

const Portfolio = () => {
  const portfolioItems = [
    {
      title: "Student Success Stories",
      description: "Transformative learning journeys and academic achievements",
      // Replacing the broken image with a working Unsplash image
      image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600&h=400&fit=crop",
      // image: "https://images.unsplash.com/photo-1523240797355-5c7c2c7e3c8d?w=600&h=400&fit=crop",
      category: "Achievement",
      icon: Award
    },
    {
      title: "Teaching Excellence",
      description: "Innovative classroom strategies and student engagement methods",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
      category: "Education",
      icon: GraduationCap
    },
    {
      title: "Parent Partnerships",
      description: "Collaborative approaches to supporting children's learning at home",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop",
      category: "Support",
      icon: Heart
    },
    {
      title: "Global Teaching Experience",
      description: "Cross-cultural education insights from six countries",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=400&fit=crop",
      category: "International",
      icon: Star
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">My Work</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dedicated to inspiring curiosity, creativity, and a lifelong love of learning in every child and family I work with.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-rose-600 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                    <item.icon size={16} />
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
