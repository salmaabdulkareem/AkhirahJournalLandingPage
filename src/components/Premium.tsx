import { useEffect } from "react";
import { Sparkles, Heart, ShieldCheck } from "lucide-react";

const Premium = () => {
    useEffect(() => {
        // Check if script already exists to avoid duplicates
        if (!document.querySelector('script[data-payment_button_id="pl_RydqqZ4NWdDUo6"]')) {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/payment-button.js";
            script.async = true;
            script.dataset.payment_button_id = "pl_RydqqZ4NWdDUo6";

            const form = document.getElementById("razorpay-form");
            if (form) {
                form.appendChild(script);
            }
        }
    }, []);

    return (
        <section className="py-24 lg:py-32 relative overflow-hidden bg-secondary/30">
            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                        <Heart className="w-4 h-4" fill="currentColor" />
                        Premium Access
                    </span>
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
                        Upgrade to
                        <br />
                        <span className="text-gradient italic">Premium Experience</span>
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8 mb-12">
                        <div className="p-6 rounded-2xl glass-card bg-background/50">
                            <ShieldCheck className="w-8 h-8 text-primary mb-4 mx-auto" />
                            <h3 className="font-semibold mb-2">Cloud Sync</h3>
                            <p className="text-sm text-muted-foreground">Keep your journal safe across all your devices.</p>
                        </div>
                        <div className="p-6 rounded-2xl glass-card bg-background/50 border-primary/30 shadow-glow">
                            <Sparkles className="w-8 h-8 text-primary mb-4 mx-auto" />
                            <h3 className="font-semibold mb-2">Detailed History</h3>
                            <p className="text-sm text-muted-foreground">Unlimited access to your spiritual journey history.</p>
                        </div>
                        <div className="p-6 rounded-2xl glass-card bg-background/50">
                            <Heart className="w-8 h-8 text-primary mb-4 mx-auto" />
                            <h3 className="font-semibold mb-2">Support Ummah</h3>
                            <p className="text-sm text-muted-foreground">Ongoing enhancements and updates for your spiritual journey.</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center p-8 rounded-[2.5rem] bg-gradient-to-b from-primary/5 to-transparent border border-primary/10 relative overflow-hidden">
                        {/* Pricing Badge */}
                        <div className="mb-6">
                            <span className="text-5xl font-bold text-foreground">₹99</span>
                            <span className="text-xl text-muted-foreground ml-1">/-</span>
                        </div>

                        <p className="text-lg text-muted-foreground mb-8 max-w-md">
                            Get lifetime access to all premium features and unlock your complete spiritual journey.
                        </p>

                        {/* Razorpay Button Container */}
                        <div className="relative z-10">
                            <form id="razorpay-form" className="min-h-[50px]">
                                {/* Script will be injected here */}
                            </form>
                        </div>

                        <p className="mt-6 text-xs text-muted-foreground opacity-60">
                            One-time payment. No monthly subscriptions.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Premium;
