import { useState, useEffect } from 'react';
import type { AvatarState } from '../../types';

interface AvatarProps {
  state: AvatarState;
  speakingText?: string;
}

export function Avatar({ state }: AvatarProps) {
  const [borderWidth, setBorderWidth] = useState(8);

  useEffect(() => {
    if (state === 'speaking') {
      const animate = () => {
        setBorderWidth(prev => prev === 8 ? 16 : 8);
      };
      const interval = setInterval(animate, 300);
      return () => clearInterval(interval);
    } else {
      setBorderWidth(8);
    }
  }, [state]);

  const getStatusColor = () => {
    switch (state) {
      case 'speaking':
        return '#00d4ff';
      case 'listening':
        return '#0099cc';
      case 'loading':
        return '#00a3cc';
      default:
        return '#718096';
    }
  };

  const getStatusText = () => {
    switch (state) {
      case 'speaking':
        return 'SPEAKING';
      case 'listening':
        return 'LISTENING';
      case 'loading':
        return 'LOADING';
      default:
        return 'READY';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center pt-4 relative">
      <div 
        className="relative w-96 h-96 rounded-full overflow-hidden border-white"
        style={{ 
          borderWidth: `${borderWidth}px`,
          transition: 'border-width 0.2s ease-in-out'
        }}
      >
        <video
          src="/cartoonavatarnomusic.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 25%' }}
        />
      </div>

      <div className="flex items-center gap-2 mt-3">
        <div
          className="w-2 h-2 rounded-full"
          style={{
            backgroundColor: getStatusColor(),
            boxShadow: `0 0 8px ${getStatusColor()}`,
          }}
        />
        <span
          className="text-[10px] font-mono tracking-widest"
          style={{ color: getStatusColor() }}
        >
          {getStatusText()}
        </span>
      </div>
    </div>
  );
}
