import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

import projectResidential from "@/assets/project-residential.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";
import projectHotel from "@/assets/project-hotel.jpg";
import projectInfrastructure from "@/assets/project-infrastructure.jpg";
import projectRenovation from "@/assets/project-renovation.jpg";
import projectInterior from "@/assets/project-interior.jpg";

const projects = [
  {
    image: projectResidential,
    title: "Sunset Villa Estate",
    category: "Residential",
    location: "Beverly Hills, CA",
  },
  {
    image: projectCommercial,
    title: "Metro Business Center",
    category: "Commercial",
    location: "Manhattan, NY",
  },
  {
    image: projectHotel,
    title: "Grand Horizon Hotel",
    category: "Hospitality",
    location: "Miami Beach, FL",
  },
  {
    image: projectInfrastructure,
    title: "Skyline Expressway",
    category: "Infrastructure",
    location: "Los Angeles, CA",
  },
  {
    image: projectRenovation,
    title: "Heritage Home Restoration",
    category: "Renovation",
    location: "Boston, MA",
  },
  {
    image: projectInterior,
    title: "Luxury Penthouse Suite",
    category: "Interior Design",
    location: "Chicago, IL",
  },
];

export const ProjectsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-xl">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-3 block">
              Our Portfolio
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <p className="text-muted-foreground">
              Explore our diverse portfolio of completed projects, showcasing our 
              commitment to excellence across various construction sectors.
            </p>
          </div>
          <Button variant="outline" size="lg" asChild className="shrink-0">
            <Link to="/projects" className="flex items-center gap-2">
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <Link
              to="/projects"
              key={i}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] shadow-md hover:shadow-xl transition-all duration-500"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-gold text-sm font-medium mb-2">
                  {project.category}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-bold text-primary-foreground mb-1 group-hover:text-gold transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm">{project.location}</p>
                
                {/* View Button */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gold flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ExternalLink className="w-5 h-5 text-navy-dark" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
