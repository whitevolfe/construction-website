import { Shield, Users, Clock, Headphones, Award, CheckCircle } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Premium Quality Materials",
    description: "We use only the finest materials sourced from trusted suppliers to ensure durability.",
  },
  {
    icon: Users,
    title: "Skilled Professionals",
    description: "Our team of certified engineers and craftsmen bring decades of combined experience.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We respect deadlines and deliver projects on schedule without compromising quality.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock assistance to address your concerns and keep your project on track.",
  },
  {
    icon: Award,
    title: "Award-Winning Work",
    description: "Recognized excellence with multiple industry awards and certifications.",
  },
  {
    icon: CheckCircle,
    title: "Affordable Solutions",
    description: "Competitive pricing with flexible payment options to fit your budget.",
  },
];

export const WhyChooseUsSection = () => {
  return (
    <section className="section-padding bg-navy text-primary-foreground">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-3 block">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Building Excellence With
              <span className="text-gold block">Every Project</span>
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8">
              For over three decades, we've been the trusted choice for clients who demand 
              excellence. Our commitment to quality, innovation, and customer satisfaction 
              sets us apart in the construction industry.
            </p>
            
            {/* Key Points */}
            <div className="space-y-4">
              {[
                "Fully licensed and insured contractors",
                "Transparent pricing with no hidden costs",
                "Modern equipment and techniques",
                "Environmentally sustainable practices",
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-primary-foreground/80">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-navy-light rounded-xl p-5 md:p-6 border border-primary-foreground/10 hover:border-gold/30 transition-colors duration-300"
              >
                <feature.icon className="w-8 h-8 text-gold mb-4" />
                <h3 className="font-semibold text-primary-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-primary-foreground/60 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
