import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export const BirthdayHero = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowMessage(true), 500);
    const timer2 = setTimeout(() => setShowButtons(true), 2000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // const playBirthdaySound = () => {
  //   // Create a simple celebratory sound effect
  //   const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  //   const oscillator = audioContext.createOscillator();
  //   const gainNode = audioContext.createGain();
    
  //   oscillator.connect(gainNode);
  //   gainNode.connect(audioContext.destination);
    
  //   oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
  //   oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.2); // E5
  //   oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.4); // G5
    
  //   gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  //   gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.6);
    
  //   oscillator.start(audioContext.currentTime);
  //   oscillator.stop(audioContext.currentTime + 0.6);
  // };
    const playBirthdaySound = () => {
        // Play custom .mp3 file
        const audio = new Audio('../Happy_birthday_to_you.mp3'); // Replace with your .mp3 file path
        audio.play().catch(error => {
          console.error('Error playing audio:', error);
        });
      };
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-cosmic" />
      
      {/* Floating Birthday Elements */}
      <div className="absolute top-1/4 left-1/4 text-6xl animate-float" style={{ animationDelay: '0s' }}>🎂</div>
      <div className="absolute top-1/3 right-1/4 text-5xl animate-float" style={{ animationDelay: '1s' }}>🎈</div>
      <div className="absolute bottom-1/3 left-1/3 text-4xl animate-float" style={{ animationDelay: '2s' }}>🎉</div>
      <div className="absolute top-1/2 right-1/3 text-5xl animate-float" style={{ animationDelay: '3s' }}>✨</div>
      <div className="absolute bottom-1/4 right-1/4 text-4xl animate-float" style={{ animationDelay: '4s' }}>🎁</div>

      {/* Main Content */}
      <div className="text-center z-10 px-4 max-w-4xl mx-auto">
        {showMessage && (
          <div className="animate-slide-in">
            <h1 className="font-cyber mt-5 text-6xl md:text-8xl font-black mb-6 bg-gradient-neon bg-clip-text text-transparent animate-text-glow">
              HAPPY BIRTHDAY HAMZA!
            </h1>
            <div className="font-cosmic text-2xl md:text-4xl mb-8 text-birthday-gold animate-glow-pulse">
              🎊 Hope your special day is absolutely AMAZING! 🎊
            </div>
            <div className="font-cosmic text-lg md:text-xl text-foreground/80 mb-12 leading-relaxed">
              Wishing you a year filled with happiness, success, and all your dreams coming true!
              <br />
              May this new year of life bring you incredible adventures! 🚀
            </div>
          </div>
        )}

        {showButtons && (
          <div className="animate-zoom-in flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={playBirthdaySound}
              className="font-cyber text-lg px-8 py-4 bg-gradient-birthday hover:scale-110 transition-all duration-300 shadow-glow-gold border-2 border-birthday-gold text-black font-bold"
            >
              🎵 Play Birthday Song! 🎵
            </Button>
            <Button 
              variant="outline"
              className="font-cosmic text-lg px-8 py-4 border-primary border-2 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-glow-cyan"
            >
              🎯 Make a Wish! 🎯
            </Button>
          </div>
        )}

        {/* Sparkle Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`
              }}
            >
              ⭐
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};