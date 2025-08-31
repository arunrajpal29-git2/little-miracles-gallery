
import { Camera, Heart, Users, Baby } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Users,
      title: "Tutoring",
      description: "I offer personalised tutoring designed to meet each child's unique learning needs. My focus areas include:",
      features: ["Structured home learning lessons", "Exam prep with confidence building", "Maths and English tutoring", "Personalised learning plans"]
    },
    {
      icon: Baby,
      title: "Mentoring",
      description: "Supporting children's academic and personal development through guidance and encouragement.",
      features: ["Goal setting and tracking", "Study skills development", "Confidence building", "Progress monitoring"]
    },
    {
      icon: Heart,
      title: "Coaching for parents",
      description: "Empowering parents with strategies to support their child's learning journey at home.",
      features: ["Learning environment setup", "Homework support strategies", "Communication techniques", "Routine establishment"]
    },
    {
      icon: Camera,
      title: "Coaching for teachers",
      description: "Professional development and classroom strategies for educators working with diverse learners.",
      features: ["Differentiation techniques", "Assessment strategies", "Classroom management", "Student engagement"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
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
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-rose-600 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-rose-600 group-hover:text-white transition-colors duration-300" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div className="border-t border-gray-100 pt-6 flex flex-col items-center">
                {/* <div className="text-2xl font-bold text-rose-600 mb-4">{service.price}</div> */}
                <ul className="space-y-2 text-sm text-gray-600 w-fit mx-auto text-left">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <span className="w-2 h-2 bg-rose-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className="mt-6 w-full bg-rose-600 text-white py-3 rounded-full hover:bg-rose-700 transition-colors duration-200 font-semibold">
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
