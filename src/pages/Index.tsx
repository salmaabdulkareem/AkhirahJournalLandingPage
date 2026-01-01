import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Aspiration from "@/components/Aspiration";
import Premium from "@/components/Premium";
import Download from "@/components/Download";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Aspiration />
        <Premium />
        <Download />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
