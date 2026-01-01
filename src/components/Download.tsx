import { Button } from "@/components/ui/button";
import { Apple, Play, Heart, Sparkles } from "lucide-react";

const Download = () => {
  return (
    <section id="download" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-card" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-glow opacity-60" />

      {/* Decorative hearts */}
      <Heart className="absolute top-1/4 left-1/6 w-8 h-8 text-primary/20 animate-float" fill="currentColor" />
      <Sparkles className="absolute bottom-1/4 right-1/6 w-6 h-6 text-accent/30 animate-float delay-300" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Arabic calligraphy */}
          <p className="font-arabic text-4xl text-primary mb-6 opacity-80">
            وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ
          </p>
          <p className="text-sm text-muted-foreground mb-8 italic">
            "And take provisions, for indeed the best provision is Taqwa" - Quran 2:197
          </p>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            Start Your Journey to the
            <br />
            <span className="text-gradient italic">Akhirah Today</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Download Akhirah Journal to begin nurturing your soul and
            building lasting spiritual habits with ease and grace.
          </p>

          {/* Download buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button variant="glow" size="xl" className="w-full sm:w-auto">
              <Apple className="w-6 h-6" />
              <div className="text-left">
                <p className="text-[10px] opacity-80 leading-none">Download on the</p>
                <p className="text-base font-bold leading-tight">App Store</p>
              </div>
            </Button>
            <Button variant="outline" size="xl" className="w-full sm:w-auto">
              <Play className="w-6 h-6" />
              <div className="text-left">
                <p className="text-[10px] opacity-80 leading-none">Get it on</p>
                <p className="text-base font-bold leading-tight">Google Play</p>
              </div>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            Free to download <Heart className="w-3 h-3 text-primary" fill="currentColor" /> Premium features at ₹99/- only
          </p>
        </div>
      </div>
    </section>
  );
};

export default Download;
