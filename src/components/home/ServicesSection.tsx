import { Link } from "react-router-dom";
import { Building2, Home, RefreshCw, Paintbrush, Construction, Lightbulb, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Home,
    title: "Residential Construction",
    description: "Custom homes, villas, and residential complexes built to perfection with premium materials.",
  },
  {
    icon: Building2,
    title: "Commercial Construction",
    description: "Office buildings, retail spaces, and corporate headquarters that inspire success.",
  },
  {
    icon: RefreshCw,
    title: "Renovation & Remodeling",
    description: "Transform your existing space into something extraordinary with expert renovations.",
  },
  {
    icon: Paintbrush,
    title: "Interior Design",
    description: "Elegant interiors that blend functionality with aesthetic excellence.",
  },
  {
    icon: Construction,
    title: "Infrastructure",
    description: "Roads, bridges, and public infrastructure built to last generations.",
  },
  {
    icon: Lightbulb,
    title: "Engineering Consultation",
    description: "Expert advice and planning to ensure your project's success from day one.",
  },
];

export const ServicesSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-3 block">
            What We Offer
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Construction Services
          </h2>
          <p className="text-muted-foreground">
            Comprehensive construction solutions tailored to meet your unique needs, 
            delivered with precision and excellence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="group bg-background rounded-xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-border"
            >
              <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                <service.icon className="w-7 h-7 text-gold group-hover:text-navy-dark transition-colors duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <Link
                to="/services"
                className="inline-flex items-center text-gold font-semibold text-sm hover:gap-3 gap-2 transition-all duration-300"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="default" size="lg" asChild>
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
