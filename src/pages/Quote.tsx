import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, ArrowRight, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const projectTypes = [
  "Residential Construction",
  "Commercial Construction",
  "Hotel/Hospitality",
  "Renovation & Remodeling",
  "Interior Design",
  "Infrastructure",
  "Other",
];

const budgetRanges = [
  "Under $50,000",
  "$50,000 - $100,000",
  "$100,000 - $250,000",
  "$250,000 - $500,000",
  "$500,000 - $1,000,000",
  "$1,000,000 - $5,000,000",
  "Over $5,000,000",
];

const timelines = [
  "ASAP",
  "Within 1-3 months",
  "Within 3-6 months",
  "Within 6-12 months",
  "More than 12 months",
  "Just exploring options",
];

const Quote = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    location: "",
    projectType: "",
    budget: "",
    timeline: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Quote Request Submitted!",
      description: "Our team will review your project and contact you within 24-48 hours.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      location: "",
      projectType: "",
      budget: "",
      timeline: "",
      description: "",
    });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-navy">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-4 block">
              Get a Quote
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Request a Free
              <span className="text-gold block">Project Estimate</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl">
              Tell us about your project and we'll provide a detailed estimate 
              tailored to your specific needs and budget.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-gold text-navy-dark flex items-center justify-center text-sm font-bold">
                      1
                    </span>
                    Your Information
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        placeholder="+1 (234) 567-890"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Company (Optional)
                      </label>
                      <Input
                        type="text"
                        placeholder="Your Company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="h-12"
                      />
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-gold text-navy-dark flex items-center justify-center text-sm font-bold">
                      2
                    </span>
                    Project Details
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Project Location *
                      </label>
                      <Input
                        type="text"
                        placeholder="City, State"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Type of Construction *
                      </label>
                      <Select
                        value={formData.projectType}
                        onValueChange={(value) => setFormData({ ...formData, projectType: value })}
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select project type" />
                        </SelectTrigger>
                        <SelectContent className="bg-background">
                          {projectTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Budget Range *
                      </label>
                      <Select
                        value={formData.budget}
                        onValueChange={(value) => setFormData({ ...formData, budget: value })}
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent className="bg-background">
                          {budgetRanges.map((range) => (
                            <SelectItem key={range} value={range}>
                              {range}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Preferred Timeline
                      </label>
                      <Select
                        value={formData.timeline}
                        onValueChange={(value) => setFormData({ ...formData, timeline: value })}
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent className="bg-background">
                          {timelines.map((timeline) => (
                            <SelectItem key={timeline} value={timeline}>
                              {timeline}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-gold text-navy-dark flex items-center justify-center text-sm font-bold">
                      3
                    </span>
                    Project Description
                  </h2>
                  <Textarea
                    placeholder="Please describe your project in detail. Include information about size, special requirements, design preferences, or any other relevant details..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    className="min-h-[200px] resize-none"
                  />
                </div>

                <Button type="submit" variant="gold" size="xl" className="w-full sm:w-auto">
                  Submit Quote Request
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* What to Expect */}
              <div className="bg-secondary rounded-xl p-6 md:p-8 border border-border">
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  What Happens Next?
                </h3>
                <div className="space-y-4">
                  {[
                    "We review your project details within 24 hours",
                    "Our team schedules a consultation call",
                    "We conduct a site visit if needed",
                    "You receive a detailed project estimate",
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="bg-navy rounded-xl p-6 md:p-8">
                <h3 className="font-display text-xl font-bold text-primary-foreground mb-4">
                  Why Choose BuildCraft?
                </h3>
                <div className="space-y-3">
                  {[
                    "30+ years of industry experience",
                    "500+ successful projects delivered",
                    "Transparent pricing, no hidden costs",
                    "Licensed, bonded, and insured",
                    "On-time project completion",
                  ].map((point, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                      <span className="text-primary-foreground/80 text-sm">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-gold rounded-xl p-6 md:p-8">
                <FileText className="w-10 h-10 text-navy-dark mb-4" />
                <h3 className="font-display text-xl font-bold text-navy-dark mb-2">
                  Prefer to Talk?
                </h3>
                <p className="text-navy-dark/80 text-sm mb-4">
                  Call us directly for immediate assistance with your project.
                </p>
                <a
                  href="tel:+1234567890"
                  className="text-lg font-bold text-navy-dark hover:underline"
                >
                  +1 (234) 567-890
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Quote;
