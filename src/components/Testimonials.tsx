
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Mother of two",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=100&h=100&fit=crop&crop=face",
      text: "The photos are absolutely stunning! You captured my children's personalities perfectly. The session was fun and relaxed, and my kids actually enjoyed it!",
      rating: 5
    },
    {
      name: "Emma (Age 8)",
      role: "Happy child",
      image: "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=100&h=100&fit=crop&crop=face",
      text: "The photo lady was super nice and made me laugh a lot! I love my pictures and can't wait to show them to grandma!",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      role: "Father of three",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=100&h=100&fit=crop&crop=face",
      text: "Professional, patient, and incredibly talented. Our family photos turned out better than we ever imagined. Highly recommend!",
      rating: 5
    },
    {
      name: "Lily (Age 6)",
      role: "Little model",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop&crop=face",
      text: "I felt like a princess! The pictures are so pretty and mommy cried happy tears when she saw them.",
      rating: 5
    },
    {
      name: "Jennifer Chen",
      role: "New mother",
      image: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=100&h=100&fit=crop&crop=face",
      text: "The newborn session was magical. So gentle with our baby and captured the most precious moments of our little one's first days.",
      rating: 5
    },
    {
      name: "David Thompson",
      role: "Proud dad",
      image: "https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=100&h=100&fit=crop&crop=face",
      text: "Worth every penny! The maternity and newborn photos are treasures we'll keep forever. Thank you for your patience and expertise.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Families Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from the parents and children who have experienced our photography sessions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
