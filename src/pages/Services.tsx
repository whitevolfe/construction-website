import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Building2, 
  Hotel, 
  Route, 
  RefreshCw, 
  Paintbrush, 
  Wrench, 
  PenTool, 
  ArrowRight,
  CheckCircle 
} from "lucide-react";

import projectResidential from "@/assets/project-residential.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";
import projectHotel from "@/assets/project-hotel.jpg";
import projectInfrastructure from "@/assets/project-infrastructure.jpg";
import projectRenovation from "@/assets/project-renovation.jpg";
import projectInterior from "@/assets/project-interior.jpg";

const services = [
  {
    id: "residential",
    icon: Home,
    title: "House Construction",
    description: "Build your dream home from the ground up with our expert residential construction services.",
    image: projectResidential,
    features: [
      "Custom home design & planning",
      "Foundation to finishing work",
      "Premium material selection",
      "Smart home integration",
      "Landscape coordination",
      "Post-construction support",
    ],
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Office Construction",
    description: "Modern office spaces designed for productivity, collaboration, and your brand identity.",
    image: projectCommercial,
    features: [
      "Commercial building design",
      "Structural engineering",
      "HVAC & electrical systems",
      "Accessibility compliance",
      "Parking facilities",
      "Green building options",
    ],
  },
  {
    id: "hospitality",
    icon: Hotel,
    title: "Hotel Construction",
    description: "World-class hospitality construction for hotels, resorts, and luxury accommodations.",
    image: projectHotel,
    features: [
      "Luxury hotel development",
      "Resort & spa facilities",
      "Restaurant & kitchen buildouts",
      "Conference & event spaces",
      "Pool & recreation areas",
      "Multi-story construction",
    ],
  },
  {
    id: "infrastructure",
    icon: Route,
    title: "Road & Infrastructure",
    description: "Critical infrastructure projects built to the highest safety and durability standards.",
    image: projectInfrastructure,
    features: [
      "Highway & road construction",
      "Bridge development",
      "Drainage systems",
      "Traffic management",
      "Public utilities",
      "Safety compliance",
    ],
  },
  {
    id: "renovation",
    icon: RefreshCw,
    title: "Renovation & Remodeling",
    description: "Transform your existing space with our comprehensive renovation and remodeling services.",
    image: projectRenovation,
    features: [
      "Complete home renovation",
      "Kitchen & bath remodeling",
      "Room additions",
      "Structural modifications",
      "Historic restoration",
      "Commercial retrofitting",
    ],
  },
  {
    id: "interior",
    icon: Paintbrush,
    title: "Interior Design",
    description: "Elegant interior solutions that combine aesthetics with functionality.",
    image: projectInterior,
    features: [
      "Space planning & design",
      "Custom cabinetry",
      "Flooring & wall finishes",
      "Lighting design",
      "Furniture selection",
      "Color consultation",
    ],
  },
  {
    id: "plumbing",
    icon: Wrench,
    title: "Plumbing & Electrical",
    description: "Complete MEP services ensuring your building's systems run flawlessly.",
    image: projectResidential,
    features: [
      "Plumbing installation",
      "Electrical wiring",
      "HVAC systems",
      "Water heater installation",
      "Energy-efficient solutions",
      "Code compliance",
    ],
  },
  {
    id: "architecture",
    icon: PenTool,
    title: "Architecture & Designing",
    description: "Innovative architectural design that brings your vision to life with precision.",
    image: projectCommercial,
    features: [
      "Architectural planning",
      "3D visualization",
      "Blueprint development",
      "Permit assistance",
      "Structural design",
      "Sustainable design",
    ],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-navy">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-4 block">
              Our Services
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Comprehensive
              <span className="text-gold block">Construction Solutions</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl">
              From residential homes to commercial complexes, we offer end-to-end 
              construction services tailored to your specific needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="space-y-16 md:space-y-24">
            {services.map((service, i) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <Button variant="gold" size="lg" asChild>
                      <Link to="/quote">Get a Quote</Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <Link to="/projects">View Projects</Link>
                    </Button>
                  </div>
                </div>
                
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full rounded-xl shadow-lg aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-navy">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
            Contact us today for a free consultation and let's discuss how we can 
            bring your construction project to life.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/quote" className="flex items-center gap-2">
              Get a Free Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
