import { useState, useEffect } from "react";
import { Sparkles, Heart, ShieldCheck, Mail } from "lucide-react";

const Premium = () => {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validateEmail = (e: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    };

    useEffect(() => {
        // Load initial email from localStorage
        const savedEmail = localStorage.getItem('customer_email');
        if (savedEmail) {
            setEmail(savedEmail);
        }

        // Check if script already exists to avoid duplicates
        if (!document.querySelector('script[data-payment_button_id="pl_RyyUf7QwNNR0rL"]')) {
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

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    };

    const handleEmailSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateEmail(email)) {
            localStorage.setItem('customer_email', email);
            setIsSubmitted(true);
        }
    };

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
                            Get lifetime access to all premium features and unlock your Akhirah Journal.
                        </p>

                        {/* Email Entry Field */}
                        <form onSubmit={handleEmailSubmit} className="w-full max-w-md mb-6 space-y-4 relative z-20">
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50 group-focus-within:text-primary transition-colors">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={handleEmailChange}
                                    placeholder="Enter your email to receive access"
                                    className="w-full pl-12 pr-6 py-4 rounded-2xl bg-background/50 border border-primary/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-foreground placeholder:text-muted-foreground/50 shadow-inner group-hover:border-primary/40 disabled:opacity-50"
                                    required
                                    disabled={isSubmitted}
                                />
                            </div>

                            {!isSubmitted && (
                                <button
                                    type="submit"
                                    className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-glow flex items-center justify-center gap-2 group"
                                >
                                    Continue to Payment
                                    <Sparkles className="w-4 h-4 group-hover:animate-pulse" />
                                </button>
                            )}
                        </form>

                        {/* Razorpay Button Container */}
                        <div className={`relative z-10 w-full flex flex-col items-center transition-all duration-500 ease-out ${isSubmitted ? 'opacity-100 translate-y-0 h-auto' : 'opacity-0 translate-y-4 h-0 overflow-hidden pointer-events-none'}`}>
                            {isSubmitted && (
                                <p className="text-sm text-primary mb-4 animate-fade-in">
                                    Email saved! You can now proceed to payment.
                                </p>
                            )}
                            <form id="razorpay-form" className="min-h-[50px] flex justify-center">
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
