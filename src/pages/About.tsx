import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, Award, Users, Building2, Target, Eye, ArrowRight } from "lucide-react";
import aboutTeamImage from "@/assets/about-team.jpg";

const stats = [
  { value: "30+", label: "Years of Experience" },
  { value: "500+", label: "Completed Projects" },
  { value: "150+", label: "Expert Team Members" },
  { value: "98%", label: "Client Satisfaction" },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To deliver exceptional construction services that exceed client expectations through innovation, quality craftsmanship, and unwavering commitment to excellence.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To be the most trusted and respected construction company, recognized for transforming visions into landmark structures that stand the test of time.",
  },
];

const certifications = [
  "ISO 9001:2015 Certified",
  "OSHA Safety Certified",
  "LEED Green Building Certified",
  "Licensed General Contractor",
  "Bonded and Insured",
  "EPA Lead-Safe Certified",
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-navy">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-4 block">
              About Us
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Building Excellence
              <span className="text-gold block">Since 1995</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl">
              For over three decades, BuildCraft has been at the forefront of the construction 
              industry, delivering projects that combine innovation, quality, and sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-gold">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-navy-dark mb-2">
                  {stat.value}
                </div>
                <div className="text-navy-dark/80 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-3 block">
                Our Story
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Legacy of Quality Construction
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 1995, BuildCraft Construction began as a small family-owned business 
                  with a simple vision: to build structures that stand the test of time while 
                  exceeding client expectations at every turn.
                </p>
                <p>
                  Over the years, we've grown into one of the region's most trusted construction 
                  companies, completing over 500 projects ranging from luxury residential homes 
                  to large-scale commercial developments and critical infrastructure.
                </p>
                <p>
                  Our success is built on a foundation of integrity, craftsmanship, and an 
                  unwavering commitment to our clients. We take pride in our diverse team of 
                  engineers, architects, and skilled tradespeople who bring every project to life.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src={aboutTeamImage}
                alt="BuildCraft construction team"
                className="rounded-xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-navy p-6 rounded-xl shadow-lg hidden md:block">
                <div className="flex items-center gap-4">
                  <Award className="w-12 h-12 text-gold" />
                  <div>
                    <div className="text-primary-foreground font-bold text-2xl">25+</div>
                    <div className="text-primary-foreground/70 text-sm">Industry Awards</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((item, i) => (
              <div
                key={i}
                className="bg-background rounded-xl p-8 md:p-10 border border-border"
              >
                <item.icon className="w-12 h-12 text-gold mb-6" />
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-3 block">
              Our Team
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Leadership
            </h2>
            <p className="text-muted-foreground">
              Our experienced leadership team brings decades of industry expertise 
              to every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "James Wilson", role: "CEO & Founder" },
              { name: "Emily Carter", role: "Chief Operations Officer" },
              { name: "David Martinez", role: "Lead Architect" },
              { name: "Sarah Johnson", role: "Project Director" },
            ].map((member, i) => (
              <div
                key={i}
                className="group bg-secondary rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-navy flex items-center justify-center mb-4 group-hover:bg-gold transition-colors duration-300">
                  <span className="text-primary-foreground text-3xl font-display font-bold group-hover:text-navy-dark transition-colors duration-300">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground text-lg">{member.name}</h3>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-3 block">
              Certifications
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Licensed & Certified
            </h2>
            <p className="text-primary-foreground/70">
              We maintain the highest industry standards with all necessary certifications 
              and licenses to ensure quality and safety.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-navy-light rounded-lg p-4 md:p-5 border border-primary-foreground/10"
              >
                <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                <span className="text-primary-foreground text-sm md:text-base">{cert}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="gold" size="lg" asChild>
              <Link to="/contact" className="flex items-center gap-2">
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
