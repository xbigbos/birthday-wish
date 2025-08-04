import { BirthdayHero } from '@/components/BirthdayHero';
import { BirthdayCountdown } from '@/components/BirthdayCountdown';
import { BirthdayMessage } from '@/components/BirthdayMessage';
import { ParticleField } from '@/components/ParticleField';
import cosmicBackground from '@/assets/cosmic-background.jpg';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Cosmic Background */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${cosmicBackground})` }}
      />
      
      {/* Particle Field */}
      <ParticleField />
      
      {/* Main Content */}
      <div className="relative z-10">
        <BirthdayHero />
        <BirthdayCountdown />
        <BirthdayMessage />
      </div>
      
      {/* Overlay Effects */}
      <div className="fixed inset-0 bg-background/10 pointer-events-none" />
    </div>
  );
};

export default Index;
