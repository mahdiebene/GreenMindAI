import { ArrowRight, ChevronRight, Cpu, Droplets, LineChart, Shield, Sparkles, TreePine, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import heroImage from "@/assets/hero-garden.jpg";
import smartGreenhouse from "@/assets/smart-greenhouse.jpg";
import aiSensor from "@/assets/ai-sensor.jpg";
import smartOrchard from "@/assets/smart-orchard.jpg";

const stats = [
  { value: "40%", label: "Water Savings" },
  { value: "60%", label: "Yield Increase" },
  { value: "24/7", label: "AI Monitoring" },
  { value: "$2.5B", label: "Market Size" },
];

const features = [
  {
    icon: Cpu,
    title: "AI-Powered Analytics",
    description: "Real-time plant health monitoring with predictive insights and automated recommendations.",
  },
  {
    icon: Droplets,
    title: "Smart Irrigation",
    description: "Precision water management that reduces waste by 40% while optimizing plant growth.",
  },
  {
    icon: LineChart,
    title: "Growth Optimization",
    description: "Data-driven cultivation strategies that increase yields by up to 60%.",
  },
  {
    icon: Shield,
    title: "Disease Prevention",
    description: "Early detection algorithms that identify and prevent crop diseases before they spread.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40 md:from-background/95 md:via-background/70 md:to-background/30" />
        </div>

        <div className="container relative mx-auto px-4 py-16 md:py-20">
          <div className="max-w-xl md:max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full glass mb-4 md:mb-6 animate-fade-in-up">
              <TreePine className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
              <span className="text-xs md:text-sm font-medium text-foreground">The Future of Agriculture</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4 md:mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Intelligent Gardening
              <span className="block text-gradient">Powered by AI</span>
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 leading-relaxed animate-fade-in-up max-w-lg" style={{ animationDelay: "0.2s" }}>
              Transform your agricultural operations with cutting-edge AI monitoring, smart sensors, and automated systems.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/invest">
                  <Sparkles className="w-4 h-4" />
                  Invest Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/technology">
                  Explore Technology
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 md:py-12 bg-primary/5 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 md:mb-2">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
              Why Invest in <span className="text-gradient">GreenMindAI</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Our technology addresses the growing demand for sustainable agriculture with proven ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-5 md:p-6 rounded-2xl glass hover:glow transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 md:mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
                Smart Greenhouse Technology
              </h2>
              <p className="text-muted-foreground text-base md:text-lg mb-4 md:mb-6 leading-relaxed">
                Our integrated greenhouse systems combine AI sensors, robotic automation, and advanced analytics to create the optimal growing environment.
              </p>
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                {[
                  "Real-time environmental monitoring",
                  "Automated climate control systems",
                  "AI-driven pest detection",
                  "Remote management dashboard",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Zap className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0" />
                    <span className="text-foreground text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="default" asChild>
                <Link to="/solutions">
                  View All Solutions
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="relative order-1 lg:order-2">
              <img
                src={smartGreenhouse}
                alt="Smart Greenhouse with AI monitoring"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 p-3 md:p-4 rounded-xl glass animate-float">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <LineChart className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs md:text-sm font-semibold text-foreground">Growth Rate</div>
                    <div className="text-xs text-primary">+23% this month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Preview */}
      <section className="py-16 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <img
                src={aiSensor}
                alt="AI Sensor attached to tree"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
                Precision Sensors
              </h2>
              <p className="text-muted-foreground text-base md:text-lg mb-4 md:mb-6 leading-relaxed">
                Our proprietary AI sensors attach directly to plants, providing continuous monitoring of vital health indicators.
              </p>
              <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                {[
                  { label: "Moisture Level", value: "Optimal" },
                  { label: "Nutrient Status", value: "Healthy" },
                  { label: "Light Exposure", value: "8h/day" },
                  { label: "Growth Rate", value: "+2.3cm" },
                ].map((item, index) => (
                  <div key={index} className="p-3 md:p-4 rounded-xl glass">
                    <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
                    <div className="text-base md:text-lg font-semibold text-primary">{item.value}</div>
                  </div>
                ))}
              </div>
              <Button variant="default" asChild>
                <Link to="/technology">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${smartOrchard})` }}
        >
          <div className="absolute inset-0 bg-background/90" />
        </div>
        <div className="container relative mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
            Join the Agricultural Revolution
          </h2>
          <p className="text-muted-foreground text-base md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto">
            Be part of the future. Invest in sustainable technology that's transforming how we grow food.
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/invest">
              <Sparkles className="w-4 h-4" />
              Schedule Investor Call
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
