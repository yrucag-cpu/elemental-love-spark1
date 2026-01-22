import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface Memory {
  id: string;
  title: string;
  date_label: string;
  description: string;
  emoji: string;
  image_url: string | null;
  order_index: number;
}

const fallbackMemories = [
  { id: '1', title: "Our First Adventure", date_label: "The Beginning", description: "Where it all started...", emoji: "🔥", image_url: null, order_index: 1 },
  { id: '2', title: "That Silly Moment", date_label: "A Fun Day", description: "When we couldn't stop laughing...", emoji: "💧", image_url: null, order_index: 2 },
  { id: '3', title: "Late Night Talks", date_label: "Under the Stars", description: "Sharing dreams and fears...", emoji: "✨", image_url: null, order_index: 3 },
  { id: '4', title: "Our Favorite Place", date_label: "Our Spot", description: "That special corner...", emoji: "💕", image_url: null, order_index: 4 },
  { id: '5', title: "Just Us Being Us", date_label: "Every Day", description: "The everyday magic...", emoji: "🌟", image_url: null, order_index: 5 },
];

const gradients = [
  "from-fire-primary/40 to-fire-deep/30",
  "from-water-primary/40 to-water-deep/30",
  "from-accent/40 to-city-purple/30",
  "from-fire-glow/40 to-water-glow/30",
  "from-water-glow/40 to-fire-glow/30",
];

const MemoryCanals = () => {
  const [memories, setMemories] = useState<Memory[]>(fallbackMemories);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMemories = async () => {
      try {
        const { data, error } = await supabase
          .from('memory_images')
          .select('*')
          .order('order_index', { ascending: true });
        
        if (error) throw error;
        if (data && data.length > 0) {
          setMemories(data);
        }
      } catch (error) {
        console.error('Error fetching memories:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMemories();
  }, []);

  const getGradient = (index: number) => gradients[index % gradients.length];

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Water canal background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-water-deep/15 to-transparent" />
      
      {/* Animated water surface */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,hsl(var(--water-primary)/0.15)_50%,transparent_100%)] animate-water-flow" />
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-water-glow/30 animate-float-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section title */}
        <div className="text-center mb-12">
          <div className="inline-block relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-script text-gradient-water mb-3">
              Memory Canals
            </h2>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-water-primary/50 to-transparent rounded-full" />
          </div>
          <p className="text-muted-foreground text-base mt-6 max-w-md mx-auto">
            Floating memories drifting through time...
          </p>
        </div>
        
        {/* Memory bottles - horizontal scroll */}
        <div className="flex gap-6 sm:gap-8 overflow-x-auto pb-8 px-4 snap-x snap-mandatory scrollbar-hide">
          {memories.map((memory, index) => (
            <div
              key={memory.id}
              onClick={() => setSelectedMemory(memory)}
              className="flex-shrink-0 w-56 sm:w-64 cursor-pointer snap-center"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Bottle shape */}
              <div className="relative h-72 sm:h-80 flex flex-col items-center animate-fade-in-up">
                {/* Bottle container */}
                <div className="relative w-full h-full glass-water rounded-3xl rounded-t-[4rem] p-5 sm:p-6 flex flex-col items-center justify-center transition-all duration-300 shadow-lg">
                  {/* Cork */}
                  <div className="absolute -top-4 w-10 h-7 bg-gradient-to-b from-amber-600 via-amber-700 to-amber-900 rounded-t-full shadow-lg" />
                  
                  {/* Memory image or placeholder */}
                  {memory.image_url ? (
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-4 border-2 border-water-primary/40 shadow-lg">
                      <img 
                        src={memory.image_url} 
                        alt={memory.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br ${getGradient(index)} flex items-center justify-center mb-4 border-2 border-water-primary/40`}>
                      <span className="text-2xl sm:text-3xl">{memory.emoji}</span>
                    </div>
                  )}
                  
                  {/* Memory title */}
                  <h3 className="text-base sm:text-lg font-script text-water-glow text-center mb-1">
                    {memory.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{memory.date_label}</p>
                  
                  {/* Click indicator */}
                  <div className="mt-3 text-xs text-water-primary/60">
                    Click to open
                  </div>
                </div>
                
                {/* Water reflection */}
                <div className="w-3/4 h-6 bg-gradient-to-b from-water-primary/20 to-transparent blur-md mt-2 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Memory detail modal */}
      {selectedMemory && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-lg"
          onClick={() => setSelectedMemory(null)}
        >
          <div 
            className="relative max-w-lg w-full glass-water rounded-3xl p-6 sm:p-8 animate-scale-in-bounce shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedMemory(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-water-primary/20 transition-colors z-10"
            >
              <X className="w-5 h-5 text-water-glow" />
            </button>
            
            {/* Decorative corner elements */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-water-primary/30 rounded-tl-3xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-water-primary/30 rounded-br-3xl" />
            
            {/* Memory image or placeholder */}
            {selectedMemory.image_url ? (
              <div className="w-full h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-water-primary/30 shadow-lg">
                <img 
                  src={selectedMemory.image_url} 
                  alt={selectedMemory.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className={`w-full h-52 sm:h-64 rounded-2xl bg-gradient-to-br ${getGradient(memories.findIndex(m => m.id === selectedMemory.id))} flex items-center justify-center mb-6 border border-water-primary/30`}>
                <span className="text-7xl sm:text-8xl">{selectedMemory.emoji}</span>
              </div>
            )}
            
            {/* Content */}
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-script text-gradient-water">
                {selectedMemory.title}
              </h3>
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-water-primary/30" />
                <p className="text-water-glow/70 text-sm">{selectedMemory.date_label}</p>
                <div className="w-8 h-px bg-water-primary/30" />
              </div>
              <p className="text-foreground/80 leading-relaxed text-base">
                {selectedMemory.description}
              </p>
            </div>
            
            {/* Floating decorations */}
            <div className="absolute -top-4 -right-4 text-2xl animate-float-slow">💕</div>
            <div className="absolute -bottom-4 -left-4 text-2xl animate-float-slow" style={{ animationDelay: '0.5s' }}>✨</div>
          </div>
        </div>
      )}
      
      {/* Water ripple effects at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-40 h-40 border border-water-primary/15 rounded-full animate-ripple" />
        <div className="absolute bottom-4 right-1/3 w-32 h-32 border border-water-glow/10 rounded-full animate-ripple" style={{ animationDelay: '0.5s' }} />
      </div>
    </section>
  );
};

export default MemoryCanals;