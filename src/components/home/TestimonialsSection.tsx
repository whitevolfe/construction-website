import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "BuildCraft exceeded all our expectations. They transformed our vision into a stunning reality. The attention to detail and professionalism was outstanding.",
    author: "Robert Anderson",
    role: "CEO, Anderson Corp",
    rating: 5,
  },
  {
    quote: "From start to finish, the team was exceptional. They delivered our commercial complex on time and within budget. Highly recommend their services!",
    author: "Sarah Mitchell",
    role: "Property Developer",
    rating: 5,
  },
  {
    quote: "The quality of work and communication throughout our home renovation was impeccable. BuildCraft truly understands customer needs.",
    author: "Michael Chen",
    role: "Homeowner",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-3 block">
            Client Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground">
            Don't just take our word for it. Here's what our valued clients 
            have to say about their experience working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="bg-background rounded-xl p-6 md:p-8 shadow-sm border border-border relative"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-gold/20 absolute top-6 right-6" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center">
                  <span className="text-gold font-semibold text-lg">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.author}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
