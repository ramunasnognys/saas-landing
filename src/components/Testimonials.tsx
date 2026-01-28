import { Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  avatarColor: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "This platform has completely transformed how we manage our projects. The automation features alone have saved us countless hours every week.",
    author: "Sarah Johnson",
    role: "Product Manager",
    company: "TechCorp",
    initials: "SJ",
    avatarColor: "bg-blue-500"
  },
  {
    quote: "The best investment we've made this year. Our team collaboration has improved dramatically, and the ROI was evident within the first month.",
    author: "Michael Chen",
    role: "CTO",
    company: "InnovateLabs",
    initials: "MC",
    avatarColor: "bg-purple-500"
  },
  {
    quote: "Intuitive, powerful, and reliable. We switched from three different tools to this one platform. Our productivity has never been higher.",
    author: "Emily Rodriguez",
    role: "Operations Director",
    company: "GrowthHub",
    initials: "ER",
    avatarColor: "bg-emerald-500"
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Loved by teams worldwide
          </h2>
          <p className="text-lg text-gray-600">
            See what our customers have to say about their experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className={`${testimonial.avatarColor} w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-white font-semibold text-sm">
                    {testimonial.initials}
                  </span>
                </div>

                {/* Name and Role */}
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-gray-600">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
