import { Award, Globe, Leaf, Target, Users } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import verticalGarden from "@/assets/vertical-garden.jpg";

const team = [
  { name: "Dr. Sarah Chen", role: "CEO & Co-Founder", bio: "Former Stanford AI researcher" },
  { name: "Michael Torres", role: "CTO & Co-Founder", bio: "Ex-Google engineering lead" },
  { name: "Emily Watson", role: "Chief Agronomist", bio: "20 years in precision agriculture" },
  { name: "David Kim", role: "VP of Engineering", bio: "IoT systems architect" },
];

const milestones = [
  { year: "2021", event: "Founded in Silicon Valley" },
  { year: "2022", event: "First commercial deployment" },
  { year: "2023", event: "Series A funding ($25M)" },
  { year: "2024", event: "Expanded to 15 countries" },
  { year: "2025", event: "1M+ sensors deployed" },
  { year: "2026", event: "Series B funding ($80M)" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">About Us</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Building the Future
              <span className="block text-gradient">of Food Production</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We're on a mission to make sustainable, high-yield agriculture accessible to growers worldwide through artificial intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="p-8 rounded-2xl glass">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower every farmer and grower with AI-powered tools that optimize crop production while preserving our planet's resources for future generations.
              </p>
            </div>
            <div className="p-8 rounded-2xl glass">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                A world where technology and nature work in harmony, ensuring food security for 10 billion people while restoring the health of our ecosystems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Leadership Team
            </h2>
            <p className="text-muted-foreground text-lg">
              Industry veterans and innovators driving the agricultural revolution.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="p-6 rounded-2xl bg-background border border-border text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-1">{member.name}</h4>
                <p className="text-sm text-primary mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Journey</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
              {milestones.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center gap-8 mb-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="inline-block p-4 rounded-xl glass">
                      <div className="text-sm font-bold text-primary mb-1">{item.year}</div>
                      <div className="text-foreground">{item.event}</div>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Recognition</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "AgTech Innovation Award", org: "World Economic Forum", year: "2025" },
              { title: "Best AI Startup", org: "TechCrunch Disrupt", year: "2024" },
              { title: "Sustainability Leader", org: "UN Global Compact", year: "2024" },
            ].map((award, index) => (
              <div key={index} className="p-6 rounded-2xl glass text-center">
                <Award className="w-10 h-10 text-primary mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-foreground mb-1">{award.title}</h4>
                <p className="text-sm text-muted-foreground">{award.org}</p>
                <p className="text-xs text-primary mt-2">{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
