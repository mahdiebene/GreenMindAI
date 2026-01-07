import { useState } from "react";
import { ArrowRight, CheckCircle, DollarSign, Send, Sparkles, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Layout } from "@/components/layout/Layout";
import { toast } from "sonner";
import smartOrchard from "@/assets/smart-orchard.jpg";

const investmentHighlights = [
  { icon: TrendingUp, title: "$2.5B TAM", description: "Total addressable market by 2028" },
  { icon: DollarSign, title: "40% Margins", description: "Gross margins on hardware + SaaS" },
  { icon: Users, title: "500+ Customers", description: "Enterprise clients across 15 countries" },
];

const Invest = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll be in touch within 24 hours.");
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${smartOrchard})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background" />
        <div className="container relative mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full glass mb-4 md:mb-6">
              <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
              <span className="text-xs md:text-sm font-medium text-foreground">Investor Relations</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 md:mb-6">
              Invest in the Future
              <span className="block text-gradient">of Agriculture</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
              Join us in building the next generation of sustainable farming technology. Series B round now open.
            </p>
          </div>
        </div>
      </section>

      {/* Investment Highlights */}
      <section className="py-8 md:py-12 bg-primary/5 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {investmentHighlights.map((item, index) => (
              <div key={index} className="flex items-center gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold text-foreground">{item.title}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Invest */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6 md:mb-8">
                Why GreenMindAI?
              </h2>
              <div className="space-y-5 md:space-y-6">
                {[
                  {
                    title: "Proven Market Fit",
                    description: "500+ enterprise customers with 95% retention rate and expanding pipeline.",
                  },
                  {
                    title: "Proprietary Technology",
                    description: "12 patents filed, unique sensor + AI stack with 3-year competitive moat.",
                  },
                  {
                    title: "Recurring Revenue",
                    description: "70% SaaS revenue with strong unit economics and low churn.",
                  },
                  {
                    title: "Global Expansion",
                    description: "Active in 15 countries with distribution partnerships signed for 30 more.",
                  },
                  {
                    title: "Sustainability Impact",
                    description: "Customers reduce water usage by 40% and increase yields by 60%.",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-3 md:gap-4">
                    <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 text-sm md:text-base">{item.title}</h4>
                      <p className="text-muted-foreground text-xs md:text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-6 md:p-8 rounded-2xl glass">
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">Schedule a Call</h3>
              <p className="text-muted-foreground text-sm md:text-base mb-6 md:mb-8">
                Get our investor deck and schedule a meeting with our team.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-foreground mb-2">
                      Full Name
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Smith"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@venture.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-foreground mb-2">
                    Firm / Company
                  </label>
                  <Input
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Venture Partners LLC"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-foreground mb-2">
                    Message (Optional)
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your interest..."
                    rows={4}
                  />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Sparkles className="w-4 h-4" />
                  Request Investor Deck
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Funding History */}
      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
              Funding History
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {[
              { round: "Seed", amount: "$3M", date: "2022", investors: "Founders, Angels" },
              { round: "Series A", amount: "$25M", date: "2023", investors: "Top AgTech VCs" },
              { round: "Series B", amount: "$80M", date: "2026", investors: "Now Open" },
            ].map((round, index) => (
              <div
                key={index}
                className={`p-5 md:p-6 rounded-2xl border ${
                  index === 2
                    ? "bg-primary/10 border-primary animate-pulse-glow"
                    : "bg-background border-border"
                }`}
              >
                <div className="text-xs md:text-sm text-muted-foreground mb-2">{round.round}</div>
                <div className="text-2xl md:text-3xl font-bold text-foreground mb-2">{round.amount}</div>
                <div className="text-xs md:text-sm text-primary">{round.date}</div>
                <div className="text-xs text-muted-foreground mt-2">{round.investors}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Invest;
