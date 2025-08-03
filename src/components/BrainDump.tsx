import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mic, Send, Sparkles, Upload } from "lucide-react";

const BrainDump = () => {
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProcess = async () => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    // Simulate AI processing
    setTimeout(() => {
      setIsProcessing(false);
      setInput("");
    }, 2000);
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Brain Dump Space
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pour out all your thoughts, ideas, and to-dos. No pressure to organize - 
            your AI companion will help sort everything out.
          </p>
        </div>
        
        <Card className="p-8 shadow-elevated bg-gradient-to-br from-card to-muted/20">
          <div className="space-y-6">
            <Textarea
              placeholder="Just start typing... 'I need to call the doctor tomorrow, remember to water plants, should probably start that project for work, feeling overwhelmed about the presentation next week...'"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-32 resize-none border-2 border-primary/20 focus:border-primary/50 rounded-xl text-base"
            />
            
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
              <div className="flex gap-3">
                <Button variant="outline" size="sm">
                  <Mic className="w-4 h-4 mr-2" />
                  Voice Input
                </Button>
                <Button variant="outline" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Image
                </Button>
              </div>
              
              <Button 
                onClick={handleProcess}
                disabled={!input.trim() || isProcessing}
                className="px-6"
              >
                {isProcessing ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Let AI Organize
                  </>
                )}
              </Button>
            </div>
            
            {input.length > 0 && (
              <div className="text-sm text-muted-foreground text-right">
                {input.length} characters • Keep going, there's no limit
              </div>
            )}
          </div>
        </Card>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            ✨ Your thoughts are safe here. Everything is processed locally and privately.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrainDump;