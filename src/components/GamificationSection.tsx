import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Zap, Target, Sparkles } from "lucide-react";

const GamificationSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-accent to-success bg-clip-text text-transparent">
            Celebrate Every Win
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dopamine-friendly rewards that celebrate your unique achievements. 
            Every small step deserves recognition.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Overview */}
          <Card className="p-6 bg-gradient-to-br from-card to-success/10 shadow-gentle">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-success rounded-lg">
                <Target className="w-5 h-5 text-success-foreground" />
              </div>
              <h3 className="font-semibold text-lg">Today's Progress</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Tasks Completed</span>
                  <span className="text-sm text-muted-foreground">7/10</span>
                </div>
                <Progress value={70} className="h-3" />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Habits Maintained</span>
                  <span className="text-sm text-muted-foreground">3/5</span>
                </div>
                <Progress value={60} className="h-3" />
              </div>
              
              <div className="pt-4 border-t">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium">Streak: 12 days!</span>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Achievements */}
          <Card className="p-6 bg-gradient-to-br from-card to-accent/10 shadow-gentle">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-accent rounded-lg">
                <Trophy className="w-5 h-5 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-lg">Recent Achievements</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-accent/10 rounded-lg">
                <Star className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-sm font-medium">Early Bird</p>
                  <p className="text-xs text-muted-foreground">Completed morning routine 5 days in a row</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-success/10 rounded-lg">
                <Zap className="w-5 h-5 text-success" />
                <div>
                  <p className="text-sm font-medium">Focus Master</p>
                  <p className="text-xs text-muted-foreground">Completed 3 deep work sessions this week</p>
                </div>
              </div>
              
              <Button variant="celebration" size="sm" className="w-full mt-4">
                <Trophy className="w-4 h-4 mr-2" />
                View All Achievements
              </Button>
            </div>
          </Card>
          
          {/* Weekly Challenge */}
          <Card className="p-6 bg-gradient-to-br from-card to-primary/10 shadow-gentle">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Star className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg">Weekly Challenge</h3>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">5/7</span>
              </div>
              
              <h4 className="font-semibold mb-2">Mindful Moments</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Take 5 minutes each day for a mindful activity
              </p>
              
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(7)].map((_, i) => (
                  <div 
                    key={i}
                    className={`w-3 h-3 rounded-full ${
                      i < 5 ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
              
              <Badge variant="outline" className="mb-4">
                2 days remaining
              </Badge>
              
              <Button variant="outline" size="sm" className="w-full">
                Log Today's Moment
              </Button>
            </div>
          </Card>
        </div>
        
        <div className="mt-12 text-center">
          <Card className="p-6 bg-gradient-to-r from-primary/10 via-accent/10 to-success/10 border-2 border-primary/20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-primary animate-gentle-bounce" />
              <h3 className="text-xl font-semibold">You're doing amazing!</h3>
              <Sparkles className="w-6 h-6 text-accent animate-gentle-bounce" />
            </div>
            <p className="text-muted-foreground mb-4">
              Remember: Progress isn't always linear, and every effort counts. 
              Your neurodivergent brain is incredibly capable and unique.
            </p>
            <Button variant="gentle" size="sm">
              💜 Send yourself some love
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GamificationSection;