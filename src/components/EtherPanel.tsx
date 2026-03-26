import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

const tracks = [
  { title: "El Vacío Respira", duration: "03:45" },
  { title: "Sangre y Cobre", duration: "04:12" },
  { title: "Ecos de la Máquina", duration: "02:50" },
  { title: "Disolución", duration: "05:05" },
  { title: "Latido Cero", duration: "03:18" }
];

const romanNumerals = ['I', 'II', 'III', 'IV', 'V'];

const EtherPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSeconds, setCurrentSeconds] = useState(0);

  const currentTrack = tracks[currentTrackIndex];
  const totalSeconds = (() => {
    const [m, s] = currentTrack.duration.split(':').map(Number);
    return m * 60 + s;
  })();

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSeconds(prev => {
          if (prev >= totalSeconds) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalSeconds]);

  const handleNext = () => {
    setCurrentTrackIndex(prev => (prev + 1) % tracks.length);
    setCurrentSeconds(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex(prev => (prev - 1 + tracks.length) % tracks.length);
    setCurrentSeconds(0);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <aside id="ether-panel" className={isOpen ? 'is-open' : ''}>
      <div 
        className="ether-toggle" 
        onClick={() => setIsOpen(!isOpen)}
        title="Abrir Archivos Sonoros"
      >
        <span className="ether-toggle-text">Frecuencias</span>
      </div>

      <div className="p-8 h-full flex flex-col relative z-10">
        <div className="mb-8 text-center">
          <div className="text-gold/60 mb-4 flex justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle cx="12" cy="12" r="10" strokeDasharray="2 4"/>
              <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.6"/>
            </svg>
          </div>
          <h2 className="font-serif text-2xl tracking-[0.2em] uppercase text-white mb-2">El Éter</h2>
          <p className="text-[10px] text-gray-500 font-light tracking-widest uppercase">Archivos Sonoros</p>
        </div>

        <div className="flex-grow overflow-y-auto pr-2 scrollbar-hide">
          {tracks.map((track, index) => (
            <div 
              key={index} 
              className={`track-item flex justify-between items-center group ${index === currentTrackIndex ? 'active' : ''}`}
              onClick={() => {
                setCurrentTrackIndex(index);
                setCurrentSeconds(0);
                setIsPlaying(true);
              }}
            >
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-500 font-mono tracking-widest mb-1">{romanNumerals[index]}.</span>
                <span className="track-title">{track.title}</span>
              </div>
              <div className={`playing-indicator ${index === currentTrackIndex && isPlaying ? 'opacity-100' : 'opacity-0'}`}>
                <div className="bar h-[40%] [animation-delay:0.1s]"></div>
                <div className="bar h-full [animation-delay:0.3s]"></div>
                <div className="bar h-[60%] [animation-delay:0.2s]"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="player-controls mt-auto border-t border-gold/15 pt-6">
          <div className="flex justify-between text-[10px] text-gray-500 font-mono tracking-widest">
            <span>{formatTime(currentSeconds)}</span>
            <span>{currentTrack.duration}</span>
          </div>
          <div 
            className="progress-container w-full h-[2px] bg-white/10 my-4 relative cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const percent = x / rect.width;
              setCurrentSeconds(Math.floor(percent * totalSeconds));
            }}
          >
            <div 
              className="progress-bar h-full bg-gold relative transition-all duration-100" 
              style={{ width: `${(currentSeconds / totalSeconds) * 100}%` }}
            >
              <div className="absolute -right-1 -top-[3px] w-2 h-2 bg-white rounded-full shadow-[0_0_8px_var(--gold-alchemy)]"></div>
            </div>
          </div>
          <div className="flex justify-center items-center gap-8 mt-6">
            <button className="text-gray-500 hover:text-gold transition-colors" onClick={handlePrev}>
              <SkipBack size={20} />
            </button>
            <button 
              className="w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-black hover:shadow-[0_0_15px_rgba(197,160,89,0.5)] transition-all"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" className="ml-1" />}
            </button>
            <button className="text-gray-500 hover:text-gold transition-colors" onClick={handleNext}>
              <SkipForward size={20} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default EtherPanel;
