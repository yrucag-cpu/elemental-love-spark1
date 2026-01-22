interface ElementCitySilhouetteProps {
  className?: string;
}

const ElementCitySilhouette = ({ className = "" }: ElementCitySilhouetteProps) => {
  return (
    <svg 
      viewBox="0 0 1440 200" 
      className={`w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMax slice"
    >
        <defs>
          <linearGradient id="cityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(270 50% 25%)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(260 40% 8%)" stopOpacity="1" />
          </linearGradient>
          <filter id="cityGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Background buildings */}
        <path
          d="M0 200 L0 120 L30 120 L30 100 L50 100 L50 80 L70 80 L70 100 L90 100 L90 130 
             L120 130 L120 90 L140 90 L140 70 L155 50 L170 70 L170 90 L190 90 L190 120
             L220 120 L220 80 L250 80 L250 60 L280 60 L280 90 L300 90 L300 110
             L340 110 L340 70 L360 70 L360 50 L380 50 L380 70 L400 70 L400 100
             L440 100 L440 60 L470 60 L470 40 L490 40 L490 60 L520 60 L520 90
             L560 90 L560 50 L590 50 L590 30 L610 20 L630 30 L630 50 L660 50 L660 80
             L700 80 L700 110 L740 110 L740 70 L770 70 L770 90 L800 90 L800 60
             L840 60 L840 40 L860 40 L860 60 L890 60 L890 100
             L930 100 L930 70 L960 70 L960 50 L990 50 L990 80 L1020 80 L1020 110
             L1060 110 L1060 60 L1090 60 L1090 40 L1110 30 L1130 40 L1130 60 L1160 60 L1160 90
             L1200 90 L1200 120 L1240 120 L1240 80 L1270 80 L1270 100 L1300 100 L1300 70
             L1340 70 L1340 50 L1370 50 L1370 80 L1400 80 L1400 110 L1440 110 L1440 200 Z"
          fill="url(#cityGradient)"
          filter="url(#cityGlow)"
        />
        
        {/* Glowing windows */}
        {[50, 130, 250, 370, 490, 610, 730, 850, 970, 1090, 1210, 1330].map((x, i) => (
          <g key={i}>
            <rect 
              x={x} 
              y={70 + (i % 3) * 20} 
              width="4" 
              height="6" 
              fill="hsl(35 100% 70%)"
              opacity={0.6 + (i % 3) * 0.2}
            >
              <animate 
                attributeName="opacity" 
                values="0.4;0.8;0.4" 
                dur={`${2 + i % 3}s`}
                repeatCount="indefinite" 
              />
            </rect>
            <rect 
              x={x + 10} 
              y={80 + (i % 2) * 15} 
              width="4" 
              height="6" 
              fill="hsl(195 100% 70%)"
              opacity={0.5 + (i % 2) * 0.3}
            >
              <animate 
                attributeName="opacity" 
                values="0.3;0.7;0.3" 
                dur={`${2.5 + i % 2}s`}
                repeatCount="indefinite" 
              />
            </rect>
      </g>
    ))}
  </svg>
  );
};

export default ElementCitySilhouette;
