import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, AlertTriangle, Calendar, Trash2 } from "lucide-react";

const EisenhowerMatrix = () => {
  const sampleTasks = {
    urgent_important: [
      { id: 1, text: "Doctor appointment reminder", priority: "high" },
      { id: 2, text: "Submit project proposal", priority: "high" }
    ],
    not_urgent_important: [
      { id: 3, text: "Plan weekly meal prep", priority: "medium" },
      { id: 4, text: "Schedule exercise routine", priority: "medium" }
    ],
    urgent_not_important: [
      { id: 5, text: "Respond to non-urgent emails", priority: "low" },
      { id: 6, text: "Organize desk space", priority: "low" }
    ],
    not_urgent_not_important: [
      { id: 7, text: "Browse social media", priority: "eliminate" },
      { id: 8, text: "Watch random YouTube videos", priority: "eliminate" }
    ]
  };

  const QuadrantCard = ({ 
    title, 
    subtitle, 
    icon: Icon, 
    tasks, 
    bgGradient, 
    textColor 
  }: {
    title: string;
    subtitle: string;
    icon: any;
    tasks: any[];
    bgGradient: string;
    textColor: string;
  }) => (
    <Card className={`p-6 ${bgGradient} shadow-gentle hover:shadow-elevated transition-all duration-300`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 ${textColor} rounded-lg bg-white/20`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className={`font-semibold ${textColor}`}>{title}</h3>
          <p className={`text-sm ${textColor} opacity-80`}>{subtitle}</p>
        </div>
      </div>
      
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white/30 backdrop-blur-sm rounded-lg p-3">
            <p className={`text-sm font-medium ${textColor}`}>{task.text}</p>
            <Badge 
              variant={task.priority === 'high' ? 'destructive' : 
                     task.priority === 'medium' ? 'default' : 
                     task.priority === 'low' ? 'secondary' : 'outline'}
              className="mt-2"
            >
              {task.priority === 'eliminate' ? 'Consider eliminating' : task.priority}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-muted/30 to-secondary/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Your Focus Matrix
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            AI-organized tasks using the Eisenhower Matrix. No decision fatigue - 
            just clear priorities that make sense for your brain.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <QuadrantCard
            title="Do First"
            subtitle="Urgent & Important"
            icon={AlertTriangle}
            tasks={sampleTasks.urgent_important}
            bgGradient="bg-gradient-to-br from-destructive/80 to-destructive/60"
            textColor="text-destructive-foreground"
          />
          
          <QuadrantCard
            title="Schedule"
            subtitle="Important, Not Urgent"
            icon={Calendar}
            tasks={sampleTasks.not_urgent_important}
            bgGradient="bg-gradient-to-br from-primary/80 to-primary/60"
            textColor="text-primary-foreground"
          />
          
          <QuadrantCard
            title="Delegate"
            subtitle="Urgent, Not Important"
            icon={Clock}
            tasks={sampleTasks.urgent_not_important}
            bgGradient="bg-gradient-to-br from-warning/80 to-warning/60"
            textColor="text-warning-foreground"
          />
          
          <QuadrantCard
            title="Eliminate"
            subtitle="Neither Urgent nor Important"
            icon={Trash2}
            tasks={sampleTasks.not_urgent_not_important}
            bgGradient="bg-gradient-to-br from-muted/80 to-muted/60"
            textColor="text-muted-foreground"
          />
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            💡 AI automatically categorizes your tasks. Drag to reorganize or let the system learn your preferences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EisenhowerMatrix;