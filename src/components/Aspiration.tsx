import { Heart, Sparkles, Sprout } from "lucide-react";

const Aspiration = () => {
    return (
        <section className="py-24 lg:py-32 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            {/* Decorative background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-glow opacity-30 blur-[100px]" />

            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                            <Sparkles className="w-4 h-4" />
                            Nurture Your Soul
                        </span>
                        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
                            Designed for the
                            <br />
                            <span className="text-gradient italic">Conscious Muslims</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-accent flex items-center justify-center">
                                    <Heart className="w-6 h-6 text-primary-foreground" fill="currentColor" />
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-semibold mb-2">Intentional Living</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Transform your daily routine into a series of intentional acts of worship and reflection,
                                        bringing more barakah into your life.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-accent flex items-center justify-center">
                                    <Sprout className="w-6 h-6 text-primary-foreground" />
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-semibold mb-2">Consistent Growth</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Small, consistent steps lead to lasting change. Akhirah Journal helps you track
                                        your progress without the overwhelm.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-accent flex items-center justify-center">
                                    <Sparkles className="w-6 h-6 text-primary-foreground" />
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-semibold mb-2">Soulful Reflections</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Deepen your connection with Allah through guided reflections that encourage
                                        honesty, gratitude, and spiritual mindfulness.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="aspect-square rounded-full bg-gradient-glow opacity-20 absolute inset-0 animate-pulse-glow" />
                            <div className="relative glass-card rounded-[2rem] p-8 border border-primary/20 backdrop-blur-xl">
                                <div className="space-y-6">
                                    <div className="h-2 w-24 bg-primary/20 rounded-full" />
                                    <div className="space-y-3">
                                        <div className="h-4 w-full bg-foreground/5 rounded-full" />
                                        <div className="h-4 w-5/6 bg-foreground/5 rounded-full" />
                                        <div className="h-4 w-4/6 bg-foreground/5 rounded-full" />
                                    </div>
                                    <div className="pt-4 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-accent" />
                                        <div className="space-y-2">
                                            <div className="h-3 w-20 bg-foreground/10 rounded-full" />
                                            <div className="h-2 w-12 bg-foreground/5 rounded-full" />
                                        </div>
                                    </div>
                                </div>

                                {/* Floating element */}
                                <div className="absolute -top-6 -right-6 p-4 rounded-2xl glass-card border-primary/30 shadow-glow animate-float">
                                    <p className="font-arabic text-xl text-primary">الحمد لله</p>
                                </div>

                                <div className="absolute -bottom-6 -left-6 p-4 rounded-2xl glass-card border-accent/30 shadow-glow animate-float delay-500">
                                    <Heart className="w-6 h-6 text-accent" fill="currentColor" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Aspiration;
