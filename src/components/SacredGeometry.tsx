import React from 'react';

const SacredGeometry: React.FC = () => {
  return (
    <>
      {/* 1. Toroide (Arriba Izquierda) */}
      <svg className="sacred-geo geo-1" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.2">
        <ellipse cx="50" cy="50" rx="45" ry="15" transform="rotate(0 50 50)" />
        <ellipse cx="50" cy="50" rx="45" ry="15" transform="rotate(30 50 50)" />
        <ellipse cx="50" cy="50" rx="45" ry="15" transform="rotate(60 50 50)" />
        <ellipse cx="50" cy="50" rx="45" ry="15" transform="rotate(90 50 50)" />
        <ellipse cx="50" cy="50" rx="45" ry="15" transform="rotate(120 50 50)" />
        <ellipse cx="50" cy="50" rx="45" ry="15" transform="rotate(150 50 50)" />
        <circle cx="50" cy="50" r="45" />
        <circle cx="50" cy="50" r="15" />
      </svg>

      {/* 2. Merkaba (Estrella Tetraédrica - Derecha) */}
      <svg className="sacred-geo geo-2" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.3">
        <polygon points="50,10 90,75 10,75" />
        <polygon points="50,90 10,25 90,25" />
        <circle cx="50" cy="50" r="40" strokeDasharray="2 4" />
        <circle cx="50" cy="50" r="23" />
        <circle cx="50" cy="50" r="8" strokeDasharray="1 3" />
      </svg>

      {/* 3. Semilla de la Vida (Abajo) */}
      <svg className="sacred-geo geo-3" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.2">
        <circle cx="50" cy="50" r="20" />
        <circle cx="50" cy="30" r="20" />
        <circle cx="50" cy="70" r="20" />
        <circle cx="32.68" cy="40" r="20" />
        <circle cx="67.32" cy="40" r="20" />
        <circle cx="32.68" cy="60" r="20" />
        <circle cx="67.32" cy="60" r="20" />
        <circle cx="50" cy="50" r="40" />
        <circle cx="50" cy="50" r="60" strokeDasharray="1 5" />
      </svg>
    </>
  );
};

export default SacredGeometry;
