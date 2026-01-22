import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CinematicParticles from '@/components/CinematicParticles';
import GrandFinale from '@/components/GrandFinale';
import { ArrowLeft, MessageCircle, X, Home } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

const Finale = () => {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [showFeedback, setShowFeedback] = useState(false);

  const handleBack = () => {
    playSound('click');
    navigate('/garden');
  };

  const handleFeedbackClick = () => {
    playSound('click');
    setShowFeedback(true);
  };

  return (
    <div className="min-h-screen bg-dark-gradient text-foreground overflow-x-hidden">
      <CinematicParticles />
      <GrandFinale />
      
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="fixed top-4 left-4 z-50 p-3 rounded-full glass-dark hover:bg-white/10 transition-all duration-300 group"
      >
        <ArrowLeft className="w-5 h-5 text-foreground/80 group-hover:text-foreground transition-colors" />
      </button>
      
      {/* Bottom Left Button Group */}
      <div className="fixed bottom-4 left-4 z-50 flex flex-col gap-3">
        {/* Return to Home Button */}
        <button
          onClick={() => {
            playSound('click');
            navigate('/home');
          }}
          className="p-3 rounded-full glass-dark hover:bg-accent/20 transition-all duration-300 group flex items-center gap-2"
        >
          <Home className="w-5 h-5 text-accent group-hover:text-accent transition-colors" />
          <span className="text-sm text-foreground/80 hidden sm:inline">Home</span>
        </button>
        
        {/* Feedback Button */}
        <button
          onClick={handleFeedbackClick}
          className="p-3 rounded-full glass-dark hover:bg-accent/20 transition-all duration-300 group flex items-center gap-2"
        >
          <MessageCircle className="w-5 h-5 text-accent group-hover:text-accent transition-colors" />
          <span className="text-sm text-foreground/80 hidden sm:inline">Feedback</span>
        </button>
      </div>
      
      {/* Feedback Modal */}
      {showFeedback && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowFeedback(false)}
        >
          <div 
            className="relative max-w-md w-[90vw] p-6 sm:p-8 rounded-3xl glass-dark text-center"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setShowFeedback(false)}
              className="absolute top-3 right-3 p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="text-4xl mb-4">💌</div>
            <h3 className="text-2xl font-script text-gradient-combined mb-4">Contact Creator</h3>
            <p className="text-foreground/80 mb-4">
              Thank you for experiencing this journey! ✨
            </p>
            <p className="text-muted-foreground text-sm">
              For feedback, suggestions, or just to say hi, 
              reach out to the creator who made this with love for you! 💕
            </p>
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-xs text-muted-foreground">
                Made with 🔥 and 💧 by Wade
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Finale;
