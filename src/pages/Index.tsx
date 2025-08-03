import Hero from "@/components/Hero";
import BrainDump from "@/components/BrainDump";
import EisenhowerMatrix from "@/components/EisenhowerMatrix";
import GamificationSection from "@/components/GamificationSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <BrainDump />
      <EisenhowerMatrix />
      <GamificationSection />
    </div>
  );
};

export default Index;
