import { Download, UserPlus, Sparkles, Heart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Download,
    title: "Download the App",
    description: "Get Akhirah Journal free on iOS or Android. Takes less than a minute.",
  },
  {
    number: "02",
    icon: UserPlus,
    title: "Create Your Profile",
    description: "Set up your personal goals, prayer preferences, and Quran progress.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Start Your Journey",
    description: "Begin daily reflections, track prayers, and watch your spiritual growth.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            <Heart className="w-4 h-4" fill="currentColor" />
            Simple Setup
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Get Started in
            <br />
            <span className="text-gradient italic">Three Easy Steps</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.number} className="relative text-center">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/40 to-transparent" />
              )}
              
              <div className="relative inline-flex flex-col items-center">
                {/* Number badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-accent text-primary-foreground text-sm font-bold flex items-center justify-center z-10 shadow-glow">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="w-24 h-24 rounded-3xl glass-card border-glow flex items-center justify-center mb-6">
                  <step.icon className="w-10 h-10 text-primary" />
                </div>
              </div>
              
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
