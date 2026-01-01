import { BookOpen, Heart, Moon, Pen, Target, History, Sparkles } from "lucide-react";

const features = [
  {
    icon: Pen,
    title: "Daily Reflections",
    description: "Guided prompts inspired by Islamic teachings to help you reflect and grow.",
  },
  {
    icon: Moon,
    title: "Prayer Tracker",
    description: "Track your five daily prayers and optional worship with beautiful visuals.",
  },
  {
    icon: BookOpen,
    title: "Quran Progress",
    description: "Record the pages you read daily and capture your reflections to deepen your connection.",
  },
  {
    icon: Target,
    title: "Spiritual Goals",
    description: "Set and achieve meaningful goals aligned with your Islamic values.",
  },
  {
    icon: Heart,
    title: "Gratitude Journal",
    description: "Cultivate shukr by recording daily blessings and practicing thankfulness.",
  },
  {
    icon: History,
    title: "Daily Journey History",
    description: "Keep a meaningful record of your spiritual activities and reflections every day.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 lg:py-32 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-glow opacity-50" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Powerful Features
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need in
            <br />
            <span className="text-gradient italic">One Beautiful App</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Thoughtfully designed tools to help you stay consistent,
            track your progress, and grow closer to Allah.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-3xl glass-card hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-accent flex items-center justify-center mb-5 group-hover:shadow-glow transition-all duration-500">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
