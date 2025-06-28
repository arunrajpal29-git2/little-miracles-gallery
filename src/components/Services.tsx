
import { Camera, Heart, Users, Baby } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Users,
      title: "Family Portraits",
      description: "Beautiful family sessions that capture your unique bond and create lasting memories.",
      price: "Starting at $299",
      features: ["60-minute session", "20+ edited photos", "Online gallery", "Print release"]
    },
    {
      icon: Baby,
      title: "Newborn Photography",
      description: "Gentle and safe newborn sessions in the comfort of your home or my studio.",
      price: "Starting at $399",
      features: ["2-hour session", "30+ edited photos", "Props included", "Safety certified"]
    },
    {
      icon: Heart,
      title: "Maternity Sessions",
      description: "Celebrate your pregnancy journey with beautiful maternity portraits.",
      price: "Starting at $249",
      features: ["45-minute session", "15+ edited photos", "Wardrobe consultation", "Partner included"]
    },
    {
      icon: Camera,
      title: "Children Photography",
      description: "Fun and playful sessions that capture your child's personality and spirit.",
      price: "Starting at $199",
      features: ["45-minute session", "20+ edited photos", "Outdoor or indoor", "Multiple outfits"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional photography services tailored to capture your most precious moments
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-300" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div className="border-t border-gray-100 pt-6">
                <div className="text-2xl font-bold text-green-600 mb-4">{service.price}</div>
                <ul className="space-y-2 text-sm text-gray-600">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center justify-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-full hover:bg-green-700 transition-colors duration-200 font-semibold">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
