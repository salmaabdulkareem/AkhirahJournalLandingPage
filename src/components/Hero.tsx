import { Button } from "@/components/ui/button";
import { Smartphone, Apple, Play, Sparkles, Heart } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-glow opacity-80 animate-pulse-glow" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary/60 rounded-full animate-pulse-glow blur-[1px]" />
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-accent/60 rounded-full animate-pulse-glow delay-200" />
      <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-purple-soft/60 rounded-full animate-pulse-glow delay-300" />
      <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-lavender/40 rounded-full animate-pulse-glow delay-500" />
      
      {/* Floating hearts */}
      <Heart className="absolute top-1/4 right-1/4 w-6 h-6 text-primary/30 animate-float" fill="currentColor" />
      <Sparkles className="absolute bottom-1/4 left-1/4 w-5 h-5 text-accent/40 animate-float delay-300" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-slide-up">
              <Smartphone className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Available on iOS & Android
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 animate-slide-up delay-100 text-foreground">
              Your Soulful
              <br />
              <span className="text-gradient italic">Islamic Journal</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed animate-slide-up delay-200">
              A beautifully crafted app to nurture your soul, track your spiritual growth, 
              and prepare for the Akhirah — with love and grace.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 animate-slide-up delay-300">
              <Button variant="glow" size="lg" className="group w-full sm:w-auto">
                <Apple className="w-5 h-5" />
                Download for iOS
              </Button>
              <Button variant="outline" size="lg" className="group w-full sm:w-auto">
                <Play className="w-5 h-5" />
                Get on Android
              </Button>
            </div>


          </div>

          {/* App Mockup */}
          <div className="relative flex justify-center animate-slide-up delay-300">
            <div className="relative">
              {/* Glow effect behind phone */}
              <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full scale-90" />
              
              {/* Phone mockup */}
              <div className="relative w-[280px] sm:w-[320px] animate-float">
                <div className="bg-gradient-card rounded-[3rem] p-3 border border-border shadow-card">
                  <div className="bg-background rounded-[2.5rem] overflow-hidden">
                    {/* Status bar */}
                    <div className="h-8 bg-card flex items-center justify-center">
                      <div className="w-20 h-5 bg-foreground/10 rounded-full" />
                    </div>
                    
                    {/* App content mockup */}
                    <div className="p-6 space-y-5">
                      {/* Header */}
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Today</p>
                        <p className="font-arabic text-2xl text-primary mt-1">بِسْمِ اللَّهِ</p>
                      </div>

                      {/* Prayer tracker */}
                      <div className="glass-card rounded-2xl p-4">
                        <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
                          <Heart className="w-3 h-3 text-primary" fill="currentColor" />
                          Prayer Status
                        </p>
                        <div className="flex justify-between">
                          {['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map((prayer, i) => (
                            <div key={prayer} className="text-center">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                                i < 3 ? 'bg-gradient-accent text-primary-foreground' : 'bg-muted text-muted-foreground'
                              }`}>
                                {prayer.charAt(0)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Quran progress */}
                      <div className="glass-card rounded-2xl p-4">
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-xs text-muted-foreground">Quran Progress</p>
                          <p className="text-xs font-medium text-primary">Juz 15</p>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full w-1/2 bg-gradient-accent rounded-full" />
                        </div>
                      </div>

                      {/* Today's reflection */}
                      <div className="bg-primary/10 rounded-2xl p-4 border border-primary/20">
                        <p className="text-xs text-primary mb-2 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Today's Reflection
                        </p>
                        <p className="text-sm text-foreground italic font-display">
                          "Alhamdulillah for the gift of another day..."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
