import { Activity, Brain, Cloud, Cpu, Leaf, Radio, Smartphone, Zap } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import aiSensor from "@/assets/ai-sensor.jpg";
import heroGarden from "@/assets/hero-garden.jpg";

const technologies = [
  {
    icon: Brain,
    title: "Machine Learning Core",
    description: "Advanced neural networks trained on millions of plant data points for accurate predictions.",
  },
  {
    icon: Radio,
    title: "IoT Sensor Network",
    description: "Mesh network of wireless sensors providing continuous real-time data collection.",
  },
  {
    icon: Cloud,
    title: "Cloud Analytics",
    description: "Scalable cloud infrastructure processing terabytes of agricultural data daily.",
  },
  {
    icon: Smartphone,
    title: "Mobile Dashboard",
    description: "Full control and monitoring from anywhere with our intuitive mobile application.",
  },
  {
    icon: Zap,
    title: "Edge Computing",
    description: "On-device AI processing for instant decisions without internet dependency.",
  },
  {
    icon: Activity,
    title: "Predictive Analytics",
    description: "Forecast crop yields, detect diseases, and optimize harvest timing with AI.",
  },
];

const Technology = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroGarden})` }}
        />
        <div className="container relative mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Cpu className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Our Technology</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              AI That Understands
              <span className="block text-gradient">Plant Biology</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Our proprietary technology stack combines cutting-edge AI with precision sensors to revolutionize how we monitor and optimize plant growth.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Grid */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-background hover:glow transition-all duration-300 hover:-translate-y-1 border border-border"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <tech.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {tech.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sensor Deep Dive */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Next-Generation Sensors
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Our patented sensor technology provides unprecedented insight into plant health with medical-grade precision.
              </p>
              <div className="space-y-6">
                {[
                  {
                    title: "Moisture Detection",
                    description: "Capacitive sensors measure soil moisture at multiple depths",
                    value: "±0.1% accuracy",
                  },
                  {
                    title: "Nutrient Analysis",
                    description: "Spectroscopic analysis of NPK levels in real-time",
                    value: "14 nutrients tracked",
                  },
                  {
                    title: "Temperature Monitoring",
                    description: "Ambient and soil temperature with predictive frost alerts",
                    value: "-40°C to +80°C range",
                  },
                  {
                    title: "Light Measurement",
                    description: "PAR sensor optimized for photosynthetic light tracking",
                    value: "0-2500 μmol/m²/s",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Leaf className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground mb-1">{item.description}</p>
                      <span className="text-xs font-medium text-primary">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src={aiSensor}
                alt="AI Sensor Technology"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              System Architecture
            </h2>
            <p className="text-muted-foreground text-lg">
              A complete ecosystem designed for scalability and reliability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: "01", title: "Sensors", desc: "Data collection" },
              { step: "02", title: "Edge", desc: "Local processing" },
              { step: "03", title: "Cloud", desc: "AI analytics" },
              { step: "04", title: "Dashboard", desc: "Insights & control" },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="p-6 rounded-2xl glass text-center">
                  <div className="text-3xl font-bold text-primary/30 mb-2">{item.step}</div>
                  <h4 className="text-lg font-semibold text-foreground mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-primary/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Technology;
