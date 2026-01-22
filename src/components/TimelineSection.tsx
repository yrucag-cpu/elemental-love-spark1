import { useState } from 'react';
import { Heart, Star, Sparkles, Sun, Calendar } from 'lucide-react';

interface TimelineEvent {
  id: number;
  title: string;
  date: string;
  description: string;
  icon: React.ReactNode;
  type: 'fire' | 'water';
}

const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    title: "The Day We Met",
    date: "Replace with your date",
    description: "Where it all began. The moment that changed everything...",
    icon: <Star className="w-5 h-5" />,
    type: 'fire',
  },
  {
    id: 2,
    title: "First Real Conversation",
    date: "Replace with your date",
    description: "When I knew you were different. Something just clicked...",
    icon: <Sparkles className="w-5 h-5" />,
    type: 'water',
  },
  {
    id: 3,
    title: "Our First Adventure",
    date: "Replace with your date",
    description: "Making memories together. Every moment with you is an adventure...",
    icon: <Sun className="w-5 h-5" />,
    type: 'fire',
  },
  {
    id: 4,
    title: "That Moment I'll Never Forget",
    date: "Replace with your date",
    description: "You know the one. The memory that lives in my heart forever...",
    icon: <Heart className="w-5 h-5" />,
    type: 'water',
  },
  {
    id: 5,
    title: "Today",
    date: "And every day forward",
    description: "Still grateful for you. Still amazed by you. Still yours...",
    icon: <Calendar className="w-5 h-5" />,
    type: 'fire',
  },
];

const TimelineSection = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <h2 className="font-script text-4xl md:text-6xl text-center text-gradient-water mb-16">
        Our Journey Together
      </h2>
      
      <div className="max-w-3xl mx-auto relative">
        {/* Central timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-fire-primary via-water-primary to-fire-glow rounded-full" />
        
        {timelineEvents.map((event, index) => (
          <div
            key={event.id}
            className={`relative flex items-center mb-12 ${
              index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
            }`}
          >
            {/* Content card */}
            <div
              className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}
            >
              <div
                onClick={() => setExpandedId(expandedId === event.id ? null : event.id)}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 
                           bg-card/80 backdrop-blur-sm border border-border
                           hover:scale-105 ${
                  event.type === 'fire' ? 'hover:glow-fire' : 'hover:glow-water'
                } ${expandedId === event.id ? (event.type === 'fire' ? 'glow-fire' : 'glow-water') : ''}`}
              >
                <h3 className={`font-script text-2xl mb-2 ${
                  event.type === 'fire' ? 'text-fire-glow' : 'text-water-glow'
                }`}>
                  {event.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-2">{event.date}</p>
                
                {expandedId === event.id && (
                  <div className="animate-fade-in-up">
                    <p className="text-foreground/80 mt-4">{event.description}</p>
                    <div className="mt-4 h-32 bg-muted/50 rounded-lg flex items-center justify-center">
                      <span className="text-muted-foreground text-sm">📷 Add your photo here</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Center icon */}
            <div className="w-2/12 flex justify-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10
                             ${event.type === 'fire' 
                               ? 'bg-fire-primary text-foreground' 
                               : 'bg-water-primary text-foreground'
                             } ${event.type === 'fire' ? 'glow-fire' : 'glow-water'}`}>
                {event.icon}
              </div>
            </div>
            
            {/* Empty space for alternating layout */}
            <div className="w-5/12" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TimelineSection;
