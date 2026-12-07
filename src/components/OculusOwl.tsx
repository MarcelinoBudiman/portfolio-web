import { useEffect, useState } from 'react';

export type OwlMood = 'idle' | 'casting' | 'guiding';

interface OculusOwlProps {
  mood: OwlMood;
  size?: number;
  motionPaused: boolean;
  onPoke?: () => void;
  interactive?: boolean;
}

export function OculusOwl({
  mood,
  size = 132,
  motionPaused,
  onPoke,
  interactive = true,
}: OculusOwlProps) {
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  // Subtle pointer tracking for Oculus's eyes when motion is active.
  useEffect(() => {
    if (motionPaused) {
      setPupilOffset({ x: 0, y: 0 });
      return;
    }

    const handleMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * 3.2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2.4;
      setPupilOffset({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [motionPaused]);

  // Occasional sleepy blink (disabled when motion is paused).
  useEffect(() => {
    if (motionPaused) {
      setIsBlinking(false);
      return;
    }

    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 180);
    }, 4600);

    return () => window.clearInterval(interval);
  }, [motionPaused]);

  const svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`oculus-svg oculus-mood-${mood}${motionPaused ? ' oculus-still' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lanternGlowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6A3" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#E6B35A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E6B35A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="opticGlowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A6FAFF" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#5CE1E6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#5CE1E6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="robeGrad" x1="40" y1="95" x2="130" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26335A" />
          <stop offset="100%" stopColor="#141B31" />
        </linearGradient>
        <linearGradient id="cyborgPlateGrad" x1="90" y1="44" x2="138" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B496E" />
          <stop offset="100%" stopColor="#1C243D" />
        </linearGradient>
      </defs>

      {/* Lantern Staff held on the right */}
      <g className="oculus-staff">
        <line
          x1="146"
          y1="56"
          x2="136"
          y2="162"
          stroke="#B58942"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M146 56 C158 50, 165 62, 158 72"
          stroke="#D7A756"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Lantern Halo (intentional focal glow, R-13) */}
        <circle
          cx="157"
          cy="82"
          r={mood === 'casting' ? 28 : 20}
          fill="url(#lanternGlowGrad)"
          className="oculus-lantern-halo"
        />
        {/* Brass Lantern Cage */}
        <path d="M150 73 H164 L162 91 H152 Z" fill="#FFE29E" stroke="#C89B54" strokeWidth="2" />
        <path d="M153 70 H161 L164 73 H150 Z" fill="#C89B54" />
        <line x1="157" y1="73" x2="157" y2="91" stroke="#B58942" strokeWidth="1.2" />
        {mood === 'casting' && (
          <circle
            cx="157"
            cy="82"
            r="22"
            stroke="#5CE1E6"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            className="oculus-cast-ring"
          />
        )}
      </g>

      {/* Scholar's Robe & Round Body */}
      <g className="oculus-body">
        <ellipse cx="86" cy="126" rx="46" ry="40" fill="url(#robeGrad)" stroke="#C89B54" strokeWidth="2" />
        {/* Robe Center Gold Trim */}
        <path d="M86 96 L76 164 M86 96 L96 164" stroke="#E6B35A" strokeWidth="1.8" opacity="0.8" />
        <path d="M62 110 Q86 124 110 110" stroke="#E6B35A" strokeWidth="2.2" fill="none" />
        {/* Cozy Feathered Chest Peek */}
        <path d="M75 104 Q86 116 97 104 L91 124 Q86 128 81 124 Z" fill="#D5C2A8" />
        {/* Left Wing (Feathered) */}
        <path
          d="M42 112 C31 126, 36 147, 53 152 C51 136, 51 122, 56 112 Z"
          fill="#6C5241"
          stroke="#49362A"
          strokeWidth="1.5"
          className="oculus-wing-left"
        />
        {/* Right Wing (Robe Sleeve reaching staff) */}
        <path
          d="M126 108 C142 112, 146 126, 138 138 C131 135, 124 126, 122 118 Z"
          fill="#26335A"
          stroke="#C89B54"
          strokeWidth="1.6"
          className="oculus-wing-right"
        />
        {/* Little Claws */}
        <path d="M70 163 L66 170 M74 164 L74 171 M78 163 L81 170" stroke="#D7A756" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M95 163 L92 170 M99 164 L99 171 M103 163 L107 170" stroke="#D7A756" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Round Owl Head: Left Feathered / Right Cyborg */}
      <g className="oculus-head">
        {/* Left Organic Feathered Half */}
        <path
          d="M86 42 C56 42, 40 62, 42 86 C44 104, 62 112, 86 112 Z"
          fill="#7D614D"
          stroke="#4F3B2E"
          strokeWidth="1.6"
        />
        {/* Left Ear Tuft */}
        <path d="M52 54 L42 36 L66 46 Z" fill="#6C5241" stroke="#4F3B2E" strokeWidth="1.4" />
        {/* Left Facial Disc */}
        <ellipse cx="66" cy="79" rx="18" ry="18" fill="#D5C2A8" />

        {/* Right Cyborg Scholar Half */}
        <path
          d="M86 42 C116 42, 132 62, 130 86 C128 104, 110 112, 86 112 Z"
          fill="url(#cyborgPlateGrad)"
          stroke="#C89B54"
          strokeWidth="1.8"
        />
        {/* Right Metal Ear Antenna */}
        <path d="M120 54 L131 35 L107 46 Z" fill="#2A3656" stroke="#C89B54" strokeWidth="1.6" />
        <circle cx="131" cy="35" r="2.6" fill="#5CE1E6" />
        {/* Center Seam & Micro Circuit Traces */}
        <line x1="86" y1="43" x2="86" y2="111" stroke="#C89B54" strokeWidth="1.8" />
        <path
          d="M92 52 H104 L110 58 M92 100 H108 L115 94"
          stroke="#5CE1E6"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Left Organic Sleepy Amber Eye */}
        <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
          <circle cx="67" cy="79" r="11" fill="#171E33" />
          <circle cx="67" cy="79" r="7.5" fill="#E6B35A" />
          <circle cx="67" cy="79" r="4" fill="#0F1424" />
          <circle cx="64.5" cy="76.5" r="1.8" fill="#FFFDF8" />
        </g>
        {/* Sleepy Eyelid */}
        <path
          d={isBlinking ? 'M55 79 Q67 86 79 79 L79 67 H55 Z' : 'M55 75 Q67 79 79 75 L79 66 H55 Z'}
          fill="#7D614D"
        />

        {/* Right Cybernetic Optical Lens (second focal glow, R-13) */}
        <circle cx="106" cy="79" r="16" fill="url(#opticGlowGrad)" />
        <circle cx="106" cy="79" r="12.5" fill="#10182B" stroke="#C89B54" strokeWidth="2.2" />
        <circle cx="106" cy="79" r="9.2" stroke="#5CE1E6" strokeWidth="1.4" strokeDasharray="3 2" />
        <g transform={`translate(${pupilOffset.x * 1.15}, ${pupilOffset.y * 1.15})`}>
          <circle cx="106" cy="79" r={mood === 'casting' ? 6.2 : 4.8} fill="#5CE1E6" />
          <circle cx="106" cy="79" r="2.1" fill="#0F1424" />
          <circle cx="104" cy="77" r="1.3" fill="#FFFFFF" />
        </g>

        {/* Little Golden Beak */}
        <path d="M81 86 L86 96 L91 86 Q86 83 81 86 Z" fill="#E6B35A" stroke="#8A5A12" strokeWidth="1.2" />

        {/* Tilted Scholar's Wizard Cap */}
        <path
          d="M44 50 Q86 38 128 50 Q86 58 44 50 Z"
          fill="#1D2847"
          stroke="#E6B35A"
          strokeWidth="1.8"
        />
        <path
          d="M58 46 L82 14 L112 46 Z"
          fill="#26335A"
          stroke="#E6B35A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M63 44 Q86 39 109 44" stroke="#5CE1E6" strokeWidth="1.5" fill="none" />
      </g>
    </svg>
  );

  if (!interactive) {
    return <div className="oculus-frame">{svg}</div>;
  }

  return (
    <button
      type="button"
      className="oculus-button"
      onClick={onPoke}
      aria-label="Interact with Oculus the cyborg owl guide"
      title="Click Oculus for a study note"
    >
      {svg}
    </button>
  );
}
