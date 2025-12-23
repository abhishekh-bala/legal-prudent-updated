import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AnimatedSection from "@/components/AnimatedSection";
import { Users, GraduationCap, Briefcase, Heart, CheckCircle, ArrowRight, Star, BookOpen, Award, Network } from "lucide-react";

const membershipTypes = [
  {
    id: "student",
    icon: GraduationCap,
    title: "Student Member",
    description: "For law students actively pursuing their legal education",
    benefits: [
      "Access to Legal Prudent Blog premium content",
      "Internship & opportunity listings",
      "Mentorship program access",
      "Workshop & webinar discounts",
      "Certificate of membership",
    ],
    eligibility: "Currently enrolled in a law program",
  },
  {
    id: "professional",
    icon: Briefcase,
    title: "Professional Member",
    description: "For practicing advocates, legal advisors, and law graduates",
    benefits: [
      "All Student Member benefits",
      "Professional networking events",
      "Guest speaker opportunities",
      "Research collaboration invites",
      "Priority legal aid referrals",
      "Continuing education credits",
    ],
    eligibility: "LLB/LLM graduate or practicing advocate",
  },
  {
    id: "volunteer",
    icon: Heart,
    title: "Volunteer Member",
    description: "For those passionate about contributing to legal awareness",
    benefits: [
      "Legal aid project participation",
      "Community outreach programs",
      "Skill development workshops",
      "Volunteer recognition awards",
      "Impact tracking dashboard",
    ],
    eligibility: "Open to all with passion for legal awareness",
  },
];

const whyJoin = [
  {
    icon: BookOpen,
    title: "Publish Your Work",
    description: "Get your legal articles, case analyses, and research published on our platform.",
  },
  {
    icon: Network,
    title: "Build Your Network",
    description: "Connect with law students, advocates, and legal professionals across India.",
  },
  {
    icon: Star,
    title: "Develop Skills",
    description: "Participate in workshops, moot courts, and mentorship programs.",
  },
  {
    icon: Award,
    title: "Earn Recognition",
    description: "Receive certificates, awards, and recommendations for your contributions.",
  },
];

const Join = () => {
  const [selectedType, setSelectedType] = useState("student");

  return (
    <>
      {/* Hero Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6">
              <Users className="h-4 w-4 text-accent" />
              <span className="text-accent text-sm font-medium">Join the Fraternity</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
              Become a <span className="gradient-text">Member</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Join our growing community of legal enthusiasts and make your mark in the legal world. 
              Whether you're a student, professional, or volunteer, there's a place for you here.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Join */}
      <section className="section-container pt-8">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Why Join Legal Prudent Fraternity?</h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyJoin.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.1}>
              <GlassCard hover className="h-full text-center p-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-accent/10 to-primary/10 w-fit mx-auto mb-4">
                  <item.icon className="h-7 w-7 text-accent" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Membership Types */}
      <section className="section-container">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Choose Your Membership</h2>
            <p className="text-muted-foreground">Select the membership type that best suits your profile</p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {membershipTypes.map((type, index) => (
            <AnimatedSection key={type.id} delay={index * 0.1}>
              <GlassCard
                hover
                className={`h-full p-6 cursor-pointer transition-all duration-300 ${
                  selectedType === type.id ? "border-accent/50 shadow-lg shadow-accent/10" : ""
                }`}
                onClick={() => setSelectedType(type.id)}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-xl ${selectedType === type.id ? "bg-accent/20" : "bg-muted/50"}`}>
                    <type.icon className={`h-6 w-6 ${selectedType === type.id ? "text-accent" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{type.title}</h3>
                    <p className="text-xs text-muted-foreground">{type.description}</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  {type.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2 text-sm">
                      <CheckCircle className={`h-4 w-4 mt-0.5 shrink-0 ${selectedType === type.id ? "text-accent" : "text-muted-foreground"}`} />
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-border/30">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Eligibility:</span> {type.eligibility}
                  </p>
                </div>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Sign Up Form */}
      <section className="section-container pt-0">
        <AnimatedSection>
          <GlassCard className="max-w-2xl mx-auto p-8 md:p-10">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Sign Up Now</h2>
              <p className="text-muted-foreground text-sm">
                Complete the form below to begin your membership application.
              </p>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="Your first name"
                    className="bg-muted/30 border-border/50 focus:border-accent/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Your last name"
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
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="Your phone number"
                  className="bg-muted/30 border-border/50 focus:border-accent/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="institution">Institution/Organization</Label>
                <Input
                  id="institution"
                  placeholder="Your university or workplace"
                  className="bg-muted/30 border-border/50 focus:border-accent/50"
                />
              </div>

              <div className="space-y-2">
                <Label>Membership Type</Label>
                <div className="p-3 rounded-xl bg-muted/30 border border-border/50">
                  <span className="text-foreground capitalize">{selectedType} Member</span>
                </div>
              </div>

              <Button variant="hero" size="lg" className="w-full">
                Submit Application
                <ArrowRight className="h-4 w-4" />
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By submitting this form, you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </form>
          </GlassCard>
        </AnimatedSection>
      </section>
    </>
  );
};

export default Join;
