import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, DollarSign, ArrowRight } from "lucide-react";

import projectResidential from "@/assets/project-residential.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";
import projectHotel from "@/assets/project-hotel.jpg";
import projectInfrastructure from "@/assets/project-infrastructure.jpg";
import projectRenovation from "@/assets/project-renovation.jpg";
import projectInterior from "@/assets/project-interior.jpg";

const projects = [
  {
    id: 1,
    image: projectResidential,
    title: "Sunset Villa Estate",
    category: "Residential",
    location: "Beverly Hills, CA",
    completionDate: "March 2024",
    budget: "$2.5M",
    description: "A stunning 8,000 sq ft luxury villa featuring modern architecture, smart home technology, and sustainable design elements. This project showcases our expertise in high-end residential construction.",
  },
  {
    id: 2,
    image: projectCommercial,
    title: "Metro Business Center",
    category: "Commercial",
    location: "Manhattan, NY",
    completionDate: "January 2024",
    budget: "$45M",
    description: "A 25-story Class A office tower with state-of-the-art facilities, LEED Platinum certification, and panoramic city views. A landmark addition to the Manhattan skyline.",
  },
  {
    id: 3,
    image: projectHotel,
    title: "Grand Horizon Hotel",
    category: "Hospitality",
    location: "Miami Beach, FL",
    completionDate: "November 2023",
    budget: "$78M",
    description: "A 5-star luxury resort featuring 350 rooms, multiple restaurants, spa facilities, and beachfront amenities. This project redefined hospitality standards in South Florida.",
  },
  {
    id: 4,
    image: projectInfrastructure,
    title: "Skyline Expressway",
    category: "Infrastructure",
    location: "Los Angeles, CA",
    completionDate: "September 2023",
    budget: "$120M",
    description: "A 15-mile elevated expressway connecting downtown to the suburbs, featuring innovative engineering solutions and minimal environmental impact.",
  },
  {
    id: 5,
    image: projectRenovation,
    title: "Heritage Home Restoration",
    category: "Renovation",
    location: "Boston, MA",
    completionDate: "July 2023",
    budget: "$850K",
    description: "Complete restoration of a 1920s colonial mansion, preserving historical elements while integrating modern amenities and energy-efficient systems.",
  },
  {
    id: 6,
    image: projectInterior,
    title: "Luxury Penthouse Suite",
    category: "Interior Design",
    location: "Chicago, IL",
    completionDate: "May 2023",
    budget: "$1.2M",
    description: "A 4,500 sq ft penthouse interior featuring custom millwork, imported materials, and bespoke furniture design throughout.",
  },
  {
    id: 7,
    image: projectResidential,
    title: "Oceanview Residences",
    category: "Residential",
    location: "San Diego, CA",
    completionDate: "February 2023",
    budget: "$18M",
    description: "A collection of 12 luxury oceanfront condominiums with private terraces, underground parking, and shared resort-style amenities.",
  },
  {
    id: 8,
    image: projectCommercial,
    title: "Tech Campus Alpha",
    category: "Commercial",
    location: "Austin, TX",
    completionDate: "December 2022",
    budget: "$95M",
    description: "A 500,000 sq ft technology campus featuring collaborative workspaces, innovation labs, and sustainable landscape design.",
  },
];

const categories = ["All", "Residential", "Commercial", "Hospitality", "Infrastructure", "Renovation", "Interior Design"];

const Projects = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-navy">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-4 block">
              Our Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Featured
              <span className="text-gold block">Projects</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl">
              Explore our diverse portfolio of completed projects, showcasing excellence 
              across residential, commercial, and infrastructure construction.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-secondary border-b border-border">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  category === "All"
                    ? "bg-navy text-primary-foreground"
                    : "bg-background text-foreground hover:bg-navy hover:text-primary-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-border"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gold text-navy-dark text-sm font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 md:p-8">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {project.completionDate}
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {project.budget}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <Button variant="outline" size="default" className="w-full">
                    View Project Details
                  </Button>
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
            Have a Project in Mind?
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
            Let's discuss how we can bring your vision to life. Our team is ready 
            to help you build something extraordinary.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/quote" className="flex items-center gap-2">
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
