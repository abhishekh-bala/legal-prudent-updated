import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import AnimatedSection from "@/components/AnimatedSection";
import { Scale, Heart, FileText, MessageSquare, CheckCircle, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Free Legal Aid",
    description: "Pro bono legal assistance for individuals who cannot afford legal representation. Our team of volunteer lawyers provides guidance on civil, criminal, and family matters.",
    features: ["Initial Legal Consultation", "Document Review", "Court Representation Referrals", "Legal Rights Education"],
    cta: "Request Free Aid",
    ctaLink: "#request-form",
  },
  {
    icon: MessageSquare,
    title: "Legal Consultations",
    description: "Professional legal consultation services with experienced practitioners. Get expert advice on various legal matters at affordable rates.",
    features: ["One-on-One Sessions", "Case Evaluation", "Legal Strategy Planning", "Follow-up Support"],
    cta: "Book Consultation",
    ctaLink: "#request-form",
  },
  {
    icon: FileText,
    title: "Drafting & Research Support",
    description: "Comprehensive legal drafting and research services for individuals, students, and organizations requiring professional legal documentation.",
    features: ["Contract Drafting", "Legal Opinions", "Case Law Research", "Pleading Preparation"],
    cta: "Get Started",
    ctaLink: "#request-form",
  },
];

const LegalAid = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6">
              <Scale className="h-4 w-4 text-accent" />
              <span className="text-accent text-sm font-medium">Legal Aid & Services</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
              Access to Justice <span className="gradient-text">For All</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that justice should not be a privilege. Our legal aid program provides 
              free assistance to those in need, while our professional services offer affordable 
              legal support to everyone.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-container pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.1}>
              <GlassCard hover className="h-full flex flex-col p-8">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-accent/10 to-primary/10 w-fit mb-6">
                  <service.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle className="h-4 w-4 text-accent shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="glassAccent" asChild>
                  <a href={service.ctaLink}>
                    {service.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="section-container">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Getting legal assistance has never been easier. Follow these simple steps.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Submit Request", desc: "Fill out our legal aid request form with your case details" },
            { step: "02", title: "Initial Review", desc: "Our team reviews your request within 24-48 hours" },
            { step: "03", title: "Consultation", desc: "Connect with a legal expert for an initial consultation" },
            { step: "04", title: "Get Support", desc: "Receive ongoing legal assistance tailored to your needs" },
          ].map((item, index) => (
            <AnimatedSection key={item.step} delay={index * 0.1}>
              <div className="relative text-center">
                <div className="text-5xl font-bold gradient-text opacity-50 mb-4">{item.step}</div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 w-1/2 h-px bg-gradient-to-r from-accent/50 to-transparent" />
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Request Form */}
      <section id="request-form" className="section-container">
        <div className="max-w-2xl mx-auto">
          <AnimatedSection>
            <GlassCard className="p-8 md:p-10">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">Request Legal Assistance</h2>
                <p className="text-muted-foreground text-sm">
                  Fill out the form below and our team will get back to you shortly.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      className="bg-muted/30 border-border/50 focus:border-accent/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="Your phone number"
                      className="bg-muted/30 border-border/50 focus:border-accent/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="bg-muted/30 border-border/50 focus:border-accent/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">Type of Service Needed</Label>
                  <select
                    id="service"
                    className="w-full h-11 px-4 rounded-xl bg-muted/30 border border-border/50 focus:border-accent/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/20"
                  >
                    <option value="">Select a service</option>
                    <option value="free-aid">Free Legal Aid</option>
                    <option value="consultation">Legal Consultation</option>
                    <option value="drafting">Drafting & Research</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Describe Your Legal Matter</Label>
                  <Textarea
                    id="description"
                    placeholder="Please provide a brief description of your legal issue..."
                    rows={5}
                    className="bg-muted/30 border-border/50 focus:border-accent/50 resize-none"
                  />
                </div>

                <Button variant="hero" size="lg" className="w-full">
                  Submit Request
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </GlassCard>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default LegalAid;
