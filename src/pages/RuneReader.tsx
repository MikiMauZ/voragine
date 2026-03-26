import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';

const RUNAS = {
  CUERVO: { nombre: 'El Cuervo', simbolo: '🦅', positiva: 'Sabiduría, guía y mensajes importantes', neutra: 'Apertura a mensajes no claros', desafiante: 'Falta de dirección' },
  OJO: { nombre: 'El Ojo', simbolo: '👁️', positiva: 'Intuición y percepción clara', neutra: 'La intuición está activa', desafiante: 'Falta de claridad' },
  PLUMA: { nombre: 'La Pluma', simbolo: '🪶', positiva: 'Ligereza, comunicación', neutra: 'Momento de equilibrio', desafiante: 'Estancamiento' },
  LUNA: { nombre: 'La Luna', simbolo: '🌙', positiva: 'Conexión emocional profunda', neutra: 'Introspección necesaria', desafiante: 'Confusión emocional' },
  SOL: { nombre: 'El Sol', simbolo: '☀️', positiva: 'Vitalidad y éxito', neutra: 'Claridad en camino', desafiante: 'Falta de energía' },
  VIENTO: { nombre: 'El Viento', simbolo: '🌪️', positiva: 'Cambio fluido', neutra: 'Cambio presente', desafiante: 'Resistencia al cambio' },
  PUENTE: { nombre: 'El Puente', simbolo: '🌉', positiva: 'Conexión y unión', neutra: 'Formando conexiones', desafiante: 'Ruptura de conexiones' },
  BOSQUE: { nombre: 'El Bosque', simbolo: '🌳', positiva: 'Exploración y descubrimiento', neutra: 'Terreno inexplorado', desafiante: 'Pérdida de dirección' },
  ESPEJO: { nombre: 'El Espejo', simbolo: '🪞', positiva: 'Reflexión honesta', neutra: 'Observación neutral', desafiante: 'Autoengaño' },
  MASCARA: { nombre: 'La Máscara', simbolo: '🎭', positiva: 'Protección necesaria', neutra: 'Cuestionamiento', desafiante: 'Engaño' },
  RAYO: { nombre: 'El Rayo', simbolo: '⚡', positiva: 'Revelación transformadora', neutra: 'Cambio en proceso', desafiante: 'Cambios caóticos' },
  ANILLO: { nombre: 'El Anillo', simbolo: '💍', positiva: 'Unión y compromiso', neutra: 'Ciclo en transición', desafiante: 'Ruptura de ciclos' },
  TORMENTA: { nombre: 'La Tormenta', simbolo: '🌩️', positiva: 'Renovación profunda', neutra: 'Caos con propósito', desafiante: 'Destrucción sin rumbo' },
  CORAZON: { nombre: 'El Corazón', simbolo: '❤️', positiva: 'Conexión emocional y amor', neutra: 'Emociones presentes', desafiante: 'Bloqueo emocional' },
  MENTE: { nombre: 'La Mente', simbolo: '🧠', positiva: 'Claridad y decisión', neutra: 'Análisis en proceso', desafiante: 'Confusión mental' }
};

interface RunaState {
  runaKey: string;
  x: number;
  y: number;
  velocidadX: number;
  velocidadY: number;
  rotacion: number;
  velocidadRotacion: number;
  excluida: boolean;
}

const RuneReader: React.FC = () => {
  const [runas, setRunas] = useState<RunaState[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [reading, setReading] = useState<any>(null);
  const tapeteRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(undefined);

  const TAMANO_RUNA = 80;
  const FRICCION = 0.92;
  const ELASTICIDAD = 0.3;

  const seleccionarNumeroRunas = () => {
    const probs = { 1: 5, 2: 15, 3: 30, 4: 30, 5: 15, 6: 5 };
    const total = Object.values(probs).reduce((a, b) => a + b, 0);
    let random = Math.random() * total;
    for (const [num, prob] of Object.entries(probs)) {
      if (random < prob) return parseInt(num);
      random -= prob;
    }
    return 3;
  };

  const lanzarRunas = () => {
    if (isAnimating || !tapeteRef.current) return;

    setReading(null);
    setIsAnimating(true);

    const runasKeys = Object.keys(RUNAS).sort(() => Math.random() - 0.5);
    const numRunas = seleccionarNumeroRunas();
    const selectedKeys = runasKeys.slice(0, numRunas);

    const centroX = tapeteRef.current.clientWidth / 2 - TAMANO_RUNA / 2;
    const centroY = tapeteRef.current.clientHeight / 2 - TAMANO_RUNA / 2;
    const fuerzaDispersion = 12;

    const newRunas = selectedKeys.map(key => {
      const angulo = Math.random() * Math.PI * 2;
      const fuerza = fuerzaDispersion * (0.8 + Math.random() * 0.4);
      return {
        runaKey: key,
        x: centroX + (Math.random() - 0.5) * 20,
        y: centroY + (Math.random() - 0.5) * 20,
        velocidadX: Math.cos(angulo) * fuerza,
        velocidadY: Math.sin(angulo) * fuerza,
        rotacion: Math.random() * 360,
        velocidadRotacion: (Math.random() - 0.5) * 20,
        excluida: false
      };
    });

    setRunas(newRunas);
  };

  const updatePhysics = () => {
    if (!tapeteRef.current) return;

    setRunas(prevRunas => {
      const nextRunas = prevRunas.map(runa => {
        let { x, y, velocidadX, velocidadY, rotacion, velocidadRotacion } = runa;

        x += velocidadX;
        y += velocidadY;
        velocidadX *= FRICCION;
        velocidadY *= FRICCION;

        const centroX = tapeteRef.current!.clientWidth / 2;
        const centroY = tapeteRef.current!.clientHeight / 2;
        const radio = Math.min(centroX, centroY) - TAMANO_RUNA / 2;

        const dx = x + TAMANO_RUNA / 2 - centroX;
        const dy = y + TAMANO_RUNA / 2 - centroY;
        const distancia = Math.sqrt(dx * dx + dy * dy);

        if (distancia > radio) {
          const angulo = Math.atan2(dy, dx);
          x = centroX + Math.cos(angulo) * radio - TAMANO_RUNA / 2;
          y = centroY + Math.sin(angulo) * radio - TAMANO_RUNA / 2;

          const normalX = dx / distancia;
          const normalY = dy / distancia;
          const dot = velocidadX * normalX + velocidadY * normalY;

          velocidadX = (velocidadX - 2 * dot * normalX) * ELASTICIDAD;
          velocidadY = (velocidadY - 2 * dot * normalY) * ELASTICIDAD;
        }

        rotacion += velocidadRotacion;
        velocidadRotacion *= 0.9;

        return { ...runa, x, y, velocidadX, velocidadY, rotacion, velocidadRotacion };
      });

      // Colisiones entre runas
      for (let i = 0; i < nextRunas.length; i++) {
        for (let j = i + 1; j < nextRunas.length; j++) {
          const r1 = nextRunas[i];
          const r2 = nextRunas[j];
          const dx = r2.x - r1.x;
          const dy = r2.y - r1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < TAMANO_RUNA) {
            const angulo = Math.atan2(dy, dx);
            const impacto = (TAMANO_RUNA - dist) * ELASTICIDAD;
            const cos = Math.cos(angulo);
            const sin = Math.sin(angulo);

            r1.velocidadX -= cos * impacto;
            r1.velocidadY -= sin * impacto;
            r2.velocidadX += cos * impacto;
            r2.velocidadY += sin * impacto;
          }
        }
      }

      const isStillAnimating = nextRunas.some(r => 
        Math.abs(r.velocidadX) > 0.1 || 
        Math.abs(r.velocidadY) > 0.1 || 
        Math.abs(r.velocidadRotacion) > 0.1
      );

      if (!isStillAnimating && isAnimating) {
        setIsAnimating(false);
        generateReading(nextRunas);
      }

      return nextRunas;
    });

    requestRef.current = requestAnimationFrame(updatePhysics);
  };

  const generateReading = (finalRunas: RunaState[]) => {
    if (finalRunas.length === 0) return;
    
    // Runa guía es la que está más arriba (menor Y)
    const runaGuia = [...finalRunas].sort((a, b) => a.y - b.y)[0];
    const acompanantes = finalRunas.filter(r => r !== runaGuia);

    setReading({
      guia: RUNAS[runaGuia.runaKey as keyof typeof RUNAS],
      acompanantes: acompanantes.map(r => RUNAS[r.runaKey as keyof typeof RUNAS])
    });
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [isAnimating]);

  const reiniciar = () => {
    setRunas([]);
    setReading(null);
    setIsAnimating(false);
  };

  return (
    <div className="min-h-screen bg-[#1a0326] text-[#e0d3f5] font-serif p-8 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9b037' fill-opacity='0.2'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-12">
        <header className="flex items-center justify-between">
          <Link to="/projects" className="flex items-center gap-2 text-[#c9b037] hover:text-white transition-colors uppercase tracking-widest text-xs font-bold">
            <ArrowLeft size={16} /> Volver
          </Link>
          <div className="text-center">
            <h1 className="text-4xl font-bold italic text-[#c9b037] tracking-wider font-serif">El Ojo del Cuervo</h1>
            <p className="text-xs uppercase tracking-[0.3em] text-[#c9b037]/60 mt-2">Runas de la Bruja</p>
          </div>
          <div className="w-20"></div>
        </header>

        <div className="flex flex-col items-center gap-12">
          <div className="flex gap-6">
            <button 
              onClick={lanzarRunas}
              disabled={isAnimating}
              className="px-8 py-3 bg-[#4a0b72] border border-[#c9b037] text-[#c9b037] rounded-sm uppercase tracking-widest text-sm font-bold hover:bg-[#2c0447] transition-all disabled:opacity-50 flex items-center gap-2"
            >
              <Sparkles size={16} /> Lanzar Runas
            </button>
            <button 
              onClick={reiniciar}
              className="px-8 py-3 border border-[#c9b037]/30 text-[#c9b037]/60 rounded-sm uppercase tracking-widest text-sm font-bold hover:text-white transition-all flex items-center gap-2"
            >
              <RotateCcw size={16} /> Reiniciar
            </button>
          </div>

          <div 
            ref={tapeteRef}
            className="w-[320px] h-[320px] md:w-[500px] md:h-[500px] rounded-full bg-gradient-to-br from-[#2c2c2c] to-[#1a1a1a] border-[10px] md:border-[20px] border-white/10 shadow-2xl relative overflow-hidden"
          >
            {/* Logo background */}
            <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
              <svg width="80%" height="80%" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 10 L90 90 L10 90 Z" />
              </svg>
            </div>

            {runas.map((runa, i) => (
              <div
                key={i}
                className={`absolute w-16 h-16 md:w-20 md:h-20 rounded-[70%] bg-[#5a0d8a]/90 border-2 md:border-4 border-[#c9b037] shadow-[0_0_15px_rgba(201,176,55,0.5)] flex flex-col items-center justify-center text-[#c9b037] transition-shadow duration-300 hover:shadow-[0_0_25px_rgba(201,176,55,1)] cursor-pointer ${!isAnimating && reading?.guia?.nombre === RUNAS[runa.runaKey as keyof typeof RUNAS].nombre ? 'ring-4 ring-[#c9b037] animate-pulse' : ''}`}
                style={{
                  transform: `translate(${runa.x}px, ${runa.y}px) rotate(${runa.rotacion}deg)`,
                  left: 0,
                  top: 0
                }}
              >
                <span className="text-xl md:text-2xl">{RUNAS[runa.runaKey as keyof typeof RUNAS].simbolo}</span>
                <span className="text-[8px] md:text-[10px] text-center px-1 font-bold uppercase">{RUNAS[runa.runaKey as keyof typeof RUNAS].nombre}</span>
              </div>
            ))}
          </div>

          {reading && (
            <div className="w-full max-w-2xl bg-[#2c0447]/70 border-2 border-[#c9b037] rounded-xl p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
              <h2 className="text-3xl font-bold italic text-[#c9b037] text-center mb-8 border-b border-[#c9b037]/20 pb-4">Tu Lectura</h2>
              
              <div className="space-y-8">
                <div className="bg-[#c9b037]/10 p-6 rounded-lg border-l-4 border-[#c9b037]">
                  <h3 className="text-[#c9b037] font-bold text-xl mb-4 flex items-center gap-2">
                    <span className="text-2xl">{reading.guia.simbolo}</span> {reading.guia.nombre} (Runa Guía)
                  </h3>
                  <div className="space-y-2 text-sm leading-relaxed">
                    <p><strong className="text-[#c9b037]">Positiva:</strong> {reading.guia.positiva}</p>
                    <p><strong className="text-[#c9b037]/70">Neutra:</strong> {reading.guia.neutra}</p>
                    <p><strong className="text-[#c9b037]/50">Desafiante:</strong> {reading.guia.desafiante}</p>
                  </div>
                </div>

                {reading.acompanantes.map((runa: any, i: number) => (
                  <div key={i} className="p-6 border-l-2 border-[#c9b037]/30 bg-white/5 rounded-lg">
                    <h3 className="text-[#c9b037]/80 font-bold text-lg mb-4 flex items-center gap-2">
                      <span className="text-xl">{runa.simbolo}</span> {runa.nombre}
                    </h3>
                    <div className="space-y-2 text-sm leading-relaxed">
                      <p><strong className="text-[#c9b037]/80">Positiva:</strong> {runa.positiva}</p>
                      <p><strong className="text-[#c9b037]/60">Neutra:</strong> {runa.neutra}</p>
                      <p><strong className="text-[#c9b037]/40">Desafiante:</strong> {runa.desafiante}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RuneReader;
