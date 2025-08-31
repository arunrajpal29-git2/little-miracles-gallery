
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Parent of two children",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=100&h=100&fit=crop&crop=face",
      text: "Renu's tutoring approach is incredible! My daughter's confidence in math has soared, and she actually looks forward to their sessions. The personalized learning plans make all the difference.",
      rating: 5
    },
    {
      name: "Emma (Age 8)",
      role: "Student",
      image: "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=100&h=100&fit=crop&crop=face",
      text: "I love learning with Renu! She makes everything fun and helps me understand things I used to find hard. I'm doing much better in school now!",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      role: "Parent of three",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=100&h=100&fit=crop&crop=face",
      text: "The parent coaching sessions have transformed how we support our children's learning at home. Renu's strategies are practical and effective - our family dynamic has improved significantly.",
      rating: 5
    },
    {
      name: "Lily (Age 6)",
      role: "Young learner",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop&crop=face",
      text: "Renu is the best! She helps me read better and makes learning exciting. I can't wait for our next session!",
      rating: 5
    },
    {
      name: "Jennifer Chen",
      role: "Teacher",
      image: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=100&h=100&fit=crop&crop=face",
      text: "Renu's teacher coaching has been invaluable. Her classroom management strategies and differentiation techniques have helped me better support my diverse learners. Highly recommend for fellow educators!",
      rating: 5
    },
    {
      name: "David Thompson",
      role: "Parent",
      image: "https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=100&h=100&fit=crop&crop=face",
      text: "The mentoring program has been life-changing for my son. Renu doesn't just focus on academics - she builds confidence, study skills, and a love for learning. Worth every penny!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Families Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from parents, students, and educators who have experienced our educational support services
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
