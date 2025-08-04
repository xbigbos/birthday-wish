import { Card } from '@/components/ui/card';

export const BirthdayMessage = () => {
  const messages = [
    {
      icon: "🌟",
      title: "Another Year of Awesome",
      message: "You're not just getting older, you're getting more awesome with each passing year!"
    },
    {
      icon: "🚀",
      title: "Ready for New Adventures",
      message: "This new year of life is going to be filled with incredible journeys and amazing discoveries!"
    },
    {
      icon: "💎",
      title: "You're One of a Kind",
      message: "There's nobody quite like you in this universe, and that makes you absolutely precious!"
    },
    {
      icon: "🎯",
      title: "Dreams Come True",
      message: "May all your wishes, hopes, and dreams manifest into beautiful reality this year!"
    }
  ];

  return (
    <div className="py-20 px-4 bg-gradient-cosmic">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-cyber text-4xl md:text-6xl text-center mb-16 bg-gradient-birthday bg-clip-text text-transparent">
          Special Messages Just for You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {messages.map((msg, index) => (
            <Card
              key={index}
              className="bg-card/10 backdrop-blur-sm border-border/30 p-8 hover:shadow-glow-purple transition-all duration-500 animate-slide-in"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <div className="text-6xl mb-6 animate-float text-center" style={{ animationDelay: `${index * 0.5}s` }}>
                {msg.icon}
              </div>
              <h3 className="font-cyber text-2xl mb-4 text-primary">
                {msg.title}
              </h3>
              <p className="font-cosmic text-lg text-foreground/80 leading-relaxed">
                {msg.message}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="font-cosmic text-3xl text-birthday-gold mb-6 animate-glow-pulse">
            🎂 Hope Your Day is as Special as You Are! 🎂
          </div>
          <div className="font-cosmic text-xl text-foreground/70">
            With love and best wishes for an incredible year ahead! 💖
          </div>
        </div>
      </div>
    </div>
  );
};