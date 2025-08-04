import { useState, useEffect } from 'react';

export const BirthdayCountdown = () => {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time in PKT (UTC+5) using toLocaleTimeString
      const timeString = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Karachi', // IANA timezone for Pakistan
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true, // 24-hour format
      });
      setCurrentTime(timeString);
    };

    // Update time immediately and then every second
    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Hours', value: currentTime.split(':')[0], color: 'text-primary' },
    { label: 'Minutes', value: currentTime.split(':')[1], color: 'text-secondary' },
    { label: 'Seconds', value: currentTime.split(':')[2], color: 'text-accent' },
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-cyber text-4xl md:text-6xl mb-12 bg-gradient-neon bg-clip-text text-transparent">
          🎉 Birthday Celebration Timer 🎉  
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {timeUnits.map((unit, index) => (
            <div
              key={unit.label}
              className="bg-card/20 backdrop-blur-sm rounded-2xl p-8 border border-border/30 shadow-lg hover:shadow-glow-cyan transition-all duration-500 animate-glow-pulse"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`font-cyber text-5xl md:text-7xl font-black ${unit.color} mb-4 animate-text-glow`}>
                {unit.value || '00'}
              </div>
              <div className="font-cosmic text-xl text-foreground/70">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 font-cosmic text-2xl text-birthday-gold animate-float">
          ✨ Time ticks on, make every moment count! ✨
        </div>
      </div>
    </div>
  );
};