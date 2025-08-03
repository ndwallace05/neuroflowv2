import { Button } from "@/components/ui/button";
import { Sparkles, Brain, Heart, Zap } from "lucide-react";
import heroBrain from "@/assets/hero-brain.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-secondary/20" />
      
      {/* Hero Image */}
      <div className="absolute inset-0 flex items-center justify-center opacity-40">
        <img 
          src={heroBrain} 
          alt="Peaceful brain illustration representing your AI companion" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Brain className="w-8 h-8 text-primary animate-gentle-bounce" />
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
              Your Neuro-Inclusive Companion
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-tight">
            Your Second Brain,
            <br />
            <span className="text-foreground">Designed for You</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            A thoughtful productivity companion built specifically for ADHD and autistic minds. 
            Transform overwhelm into clarity with AI-powered organization, gentle guidance, and 
            celebration of your unique way of thinking.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="px-8 py-4 text-lg">
              <Sparkles className="w-5 h-5 mr-2" />
              Start Your Journey
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
              <Heart className="w-5 h-5 mr-2" />
              Learn More
            </Button>
          </div>
          
          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-gentle hover:shadow-elevated transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">AI-Powered Parsing</h3>
              <p className="text-sm text-muted-foreground">
                Effortlessly transform brain dumps into organized tasks and habits
              </p>
            </div>
            
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-gentle hover:shadow-elevated transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-success rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Zap className="w-6 h-6 text-success-foreground" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Smart Prioritization</h3>
              <p className="text-sm text-muted-foreground">
                Eisenhower Matrix organization reduces decision fatigue
              </p>
            </div>
            
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-gentle hover:shadow-elevated transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Heart className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Gentle Motivation</h3>
              <p className="text-sm text-muted-foreground">
                Celebrate progress with dopamine-friendly rewards
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;