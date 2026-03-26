import React, { useState, useEffect, useRef } from 'react';

const mysticWords = [
  "ILUSIÓN", "IDENTIDAD", "TIEMPO", "RUIDO", "EGO",
  "SANGRE", "MIEDO", "MEMORIA", "FORMA", "NADA", "TODO"
];

interface RitualOverlayProps {
  isActive: boolean;
  onComplete: () => void;
}

const RitualOverlay: React.FC<RitualOverlayProps> = ({ isActive, onComplete }) => {
  const [ticks, setTicks] = useState(0);
  const [mantra, setMantra] = useState("");
  const [bgColor, setBgColor] = useState("#000");
  const [activeImgIndex, setActiveImgIndex] = useState<number | null>(null);
  const [imgStyles, setImgStyles] = useState<any>({});
  const [isFinished, setIsFinished] = useState(false);
  
  const maxTicks = 45;
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isActive && !isFinished) {
      intervalRef.current = setInterval(() => {
        setTicks(prev => {
          if (prev >= maxTicks) {
            clearInterval(intervalRef.current);
            setIsFinished(true);
            return prev;
          }
          
          setMantra(mysticWords[Math.floor(Math.random() * mysticWords.length)]);
          const colors = ['#030303', '#000000', '#ffffff', '#5c0a15', '#1a1a1a'];
          setBgColor(colors[Math.floor(Math.random() * colors.length)]);
          
          if (Math.random() > 0.2) {
            setActiveImgIndex(Math.floor(Math.random() * 4));
            setImgStyles({
              transform: `translate(-50%, -50%) scale(${1 + Math.random() * 4}) rotate(${(Math.random() - 0.5) * 360}deg)`,
              filter: `contrast(${150 + Math.random() * 300}%) saturate(${Math.random() > 0.5 ? 0 : 300}%) invert(${Math.random() > 0.7 ? 1 : 0})`,
              opacity: Math.random() > 0.4 ? 0.8 : 1
            });
          } else {
            setActiveImgIndex(null);
          }
          
          return prev + 1;
        });
      }, 100);
    }
    return () => clearInterval(intervalRef.current);
  }, [isActive, isFinished]);

  useEffect(() => {
    if (isFinished) {
      setMantra("EL VACÍO");
      setBgColor("#000");
      setActiveImgIndex(null);
      
      const timeout = setTimeout(() => {
        onComplete();
        // Reset for next time
        setTimeout(() => {
          setIsFinished(false);
          setTicks(0);
          setMantra("");
        }, 5000);
      }, 3000);
      
      return () => clearTimeout(timeout);
    }
  }, [isFinished, onComplete]);

  if (!isActive) return null;

  return (
    <div 
      id="ritual-overlay" 
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-[5000ms] ${isFinished ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'}`}
      style={{ backgroundColor: bgColor }}
    >
      {[1, 2, 3, 4].map((num, i) => (
        <img 
          key={num}
          src={`https://picsum.photos/seed/${['alma', 'caos', 'espejo', 'sangre'][i]}/800/600`} 
          className="chaos-img absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 mix-blend-exclusion pointer-events-none will-change-transform"
          style={{ 
            opacity: activeImgIndex === i ? imgStyles.opacity : 0,
            transform: activeImgIndex === i ? imgStyles.transform : 'translate(-50%, -50%)',
            filter: activeImgIndex === i ? imgStyles.filter : 'none'
          }}
          alt=""
        />
      ))}
      <div 
        className="flash-text font-serif uppercase tracking-[0.1em] text-white z-10 mix-blend-difference text-center transition-all duration-100"
        style={{ 
          opacity: mantra ? 1 : 0,
          fontSize: isFinished ? '4vw' : '10vw',
          letterSpacing: isFinished ? '0.5em' : '0.1em',
          transform: isFinished ? 'none' : `scale(${1 + Math.random() * 0.5}) rotate(${(Math.random() - 0.5) * 10}deg)`
        }}
      >
        {mantra}
      </div>
    </div>
  );
};

export default RitualOverlay;
