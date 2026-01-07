import { ArrowRight, Building2, Factory, Home, TreePine } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import smartGreenhouse from "@/assets/smart-greenhouse.jpg";
import smartOrchard from "@/assets/smart-orchard.jpg";
import verticalGarden from "@/assets/vertical-garden.jpg";

const solutions = [
  {
    icon: Factory,
    title: "Commercial Farms",
    description: "Scale your operations with enterprise-grade monitoring covering thousands of acres with unified analytics.",
    features: ["Multi-zone monitoring", "Fleet management", "Yield optimization", "Compliance reporting"],
    image: smartOrchard,
  },
  {
    icon: Building2,
    title: "Smart Greenhouses",
    description: "Complete climate control integration with automated systems for year-round precision growing.",
    features: ["Climate automation", "CO2 management", "Lighting control", "Hydroponic integration"],
    image: smartGreenhouse,
  },
  {
    icon: TreePine,
    title: "Vertical Farms",
    description: "Urban agriculture solutions with AI-optimized growing conditions for maximum space efficiency.",
    features: ["Space optimization", "Energy efficiency", "Rapid cycling", "Quality consistency"],
    image: verticalGarden,
  },
];

const Solutions = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Home className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Solutions</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Solutions for Every
              <span className="block text-gradient">Growing Operation</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              From small greenhouses to large commercial farms, our flexible platform adapts to your unique needs.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 mb-4">
                    <solution.icon className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">Solution</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {solution.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                    {solution.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-3 mb-8">
                    {solution.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="default" asChild>
                    <Link to="/invest">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="rounded-2xl shadow-2xl w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Partners */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Seamless Integrations
            </h2>
            <p className="text-muted-foreground text-lg">
              Our platform works with the tools and systems you already use.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["John Deere", "Climate Corp", "Trimble", "AGCO", "CNH Industrial", "Kubota", "Netafim", "Valmont"].map(
              (partner, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-background border border-border flex items-center justify-center"
                >
                  <span className="text-lg font-medium text-muted-foreground">{partner}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Solutions;
