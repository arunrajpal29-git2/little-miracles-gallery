
import { BookOpen, Users, Heart, GraduationCap } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

const Services = () => {
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const services = [
    {
      icon: BookOpen,
      title: "Tutoring",
      description: "I offer personalised tutoring designed to meet each child's unique learning needs. My focus areas include:",
      features: ["Structured home learning lessons", "Exam prep with confidence building", "Maths and English tutoring", "Personalised learning plans"],
      detailedDescription: "Personalised tutoring sessions tailored to your child's specific needs and learning style. I work with children of all abilities, from those needing extra support to those seeking additional challenge. Each session is designed to build confidence, develop critical thinking skills, and create a love for learning.",
      additionalInfo: [
        "One-on-one attention and customised lesson plans",
        "Regular progress reports and parent communication",
        "Flexible scheduling to fit your family's routine",
        "Online and in-person sessions available"
      ]
    },
    {
      icon: Users,
      title: "Mentoring",
      description: "Supporting children's academic and personal development through guidance and encouragement.",
      features: ["Goal setting and tracking", "Study skills development", "Confidence building", "Progress monitoring"],
      detailedDescription: "Long-term mentoring relationships that go beyond academics to support your child's overall development. I help children set meaningful goals, develop essential life skills, and build the confidence they need to succeed both in and out of the classroom.",
      additionalInfo: [
        "Weekly check-ins and goal review sessions",
        "Development of executive function skills",
        "Emotional support and stress management",
        "Career and future planning guidance"
      ]
    },
    {
      icon: Heart,
      title: "Coaching for parents",
      description: "Empowering parents with strategies to support their child's learning journey at home.",
      features: ["Learning environment setup", "Homework support strategies", "Communication techniques", "Routine establishment"],
      detailedDescription: "Parent coaching sessions that equip you with practical tools and strategies to create an optimal learning environment at home. Learn how to support your child's education while maintaining a positive, stress-free family dynamic.",
      additionalInfo: [
        "Home learning environment assessment and setup",
        "Effective communication strategies for learning",
        "Homework support without taking over",
        "Balancing academic support with family time"
      ]
    },
    {
      icon: GraduationCap,
      title: "Coaching for teachers",
      description: "Professional development and classroom strategies for educators working with diverse learners.",
      features: ["Differentiation techniques", "Assessment strategies", "Classroom management", "Student engagement"],
      detailedDescription: "Professional development coaching for teachers who want to enhance their classroom practice and better support diverse learners. I provide practical strategies, lesson planning support, and classroom management techniques.",
      additionalInfo: [
        "Differentiation strategies for mixed-ability classrooms",
        "Assessment design and implementation",
        "Classroom management and engagement techniques",
        "Individual education plan (IEP) support"
      ]
    }
  ];

  const handleLearnMore = (service: any) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const scrollToBooking = () => {
    setIsModalOpen(false);
    const element = document.querySelector("#booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Educational support services tailored to meet diverse learning needs and goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group hover:-translate-y-1 transition-transform duration-300 flex flex-col h-full"
            >
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-rose-600 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-rose-600 group-hover:text-white transition-colors duration-300" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div className="border-t border-gray-100 pt-6 flex flex-col items-center flex-grow">
                <ul className="space-y-2 text-sm text-gray-600 w-fit mx-auto text-left">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <span className="w-2 h-2 bg-rose-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <button 
                onClick={() => handleLearnMore(service)}
                className="mt-6 w-full bg-rose-600 text-white py-3 rounded-full hover:bg-rose-700 transition-colors duration-200 font-semibold"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              {selectedService && (
                <>
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                    <selectedService.icon className="w-6 h-6 text-rose-600" />
                  </div>
                  <span className="text-2xl">{selectedService?.title}</span>
                </>
              )}
            </DialogTitle>
          </DialogHeader>
          
          {selectedService && (
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                {selectedService.detailedDescription}
              </p>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">What's included:</h4>
                <ul className="space-y-2">
                  {selectedService.additionalInfo.map((info: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-rose-600 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">{info}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <button onClick={scrollToBooking} className="w-full bg-rose-600 text-white py-3 rounded-full hover:bg-rose-700 transition-colors duration-200 font-semibold">
                  Get Started
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Services;
