import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import AnimatedSection from "@/components/AnimatedSection";
import { Mail, MapPin, Phone, Send, Linkedin, Instagram, Twitter, ArrowRight } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "legalprudentfraternity@gmail.com",
    description: "We typically respond within 24 hours",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Supreme Court, New Delhi",
    description: "Operating across India",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 9608762166",
    description: "Mon-Sat, 10:00 AM - 6:00 PM IST",
  },
];

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter/X", href: "#" },
];

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6">
              <Mail className="h-4 w-4 text-accent" />
              <span className="text-accent text-sm font-medium">Contact Us</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have questions about our legal aid services, collaborations, or need procedural guidance? 
              We'd love to hear from you. Reach out and let's start a conversation.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-container pt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.1}>
              <GlassCard hover className="text-center p-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-accent/10 to-primary/10 w-fit mx-auto mb-4">
                  <item.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-accent font-medium mb-1">{item.value}</p>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Contact Form and Social */}
      <section className="section-container pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <AnimatedSection className="lg:col-span-2">
            <GlassCard className="p-8 md:p-10">
              <h2 className="text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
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
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="bg-muted/30 border-border/50 focus:border-accent/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="What is this regarding?"
                    className="bg-muted/30 border-border/50 focus:border-accent/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Write your message here..."
                    rows={6}
                    className="bg-muted/30 border-border/50 focus:border-accent/50 resize-none"
                  />
                </div>

                <Button variant="hero" size="lg" className="w-full sm:w-auto">
                  Send Message
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </GlassCard>
          </AnimatedSection>

          {/* Social & Additional Info */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              <GlassCard className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Connect With Us</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Follow us on social media for the latest updates, legal insights, and community news.
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="p-3 rounded-xl bg-muted/30 hover:bg-accent/20 hover:text-accent transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Quick Enquiries</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-accent mt-0.5" />
                    <span className="text-muted-foreground">
                      <span className="text-foreground font-medium">Legal Aid:</span> legalprudentfraternity@gmail.com
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-accent mt-0.5" />
                    <span className="text-muted-foreground">
                      <span className="text-foreground font-medium">Collaborations:</span> legalprudentfraternity@gmail.com
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-accent mt-0.5" />
                    <span className="text-muted-foreground">
                      <span className="text-foreground font-medium">Blog Submissions:</span> legalprudentfraternity@gmail.com
                    </span>
                  </li>
                </ul>
              </GlassCard>

              <GlassCard className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Office Hours</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-foreground">10:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-foreground">10:00 AM - 2:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-foreground">Closed</span>
                  </li>
                </ul>
              </GlassCard>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Contact;
