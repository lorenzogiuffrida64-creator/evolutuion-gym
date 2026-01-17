
import React, { useMemo } from 'react';

const BackgroundEffects: React.FC = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${10 + Math.random() * 10}s`,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Soft Animated Gradient Overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-red-900/20 blur-[150px] animate-pulse rounded-full"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-zinc-800/40 blur-[150px] animate-pulse delay-1000 rounded-full"></div>
      </div>

      {/* Light Beams */}
      <div className="absolute inset-0 opacity-20">
        <div className="glow-beam absolute top-[-50%] left-0 w-32 h-[200%]"></div>
        <div className="glow-beam absolute top-[-50%] left-[40%] w-64 h-[200%] opacity-50"></div>
        <div className="glow-beam absolute top-[-50%] left-[80%] w-48 h-[200%]"></div>
      </div>

      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundEffects;
