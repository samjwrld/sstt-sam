import { CORRIDOR_NODES, Language } from '../data/companyData';

interface CorridorMapProps {
  lang: Language;
  activeNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

export function CorridorMap({
  lang,
  activeNodeId,
  onSelectNode,
}: CorridorMapProps) {
  const corridors = CORRIDOR_NODES.filter((n) => n.kind === 'corridor');
  const activeNode =
    CORRIDOR_NODES.find((node) => node.id === activeNodeId) ?? CORRIDOR_NODES[0];

  return (
    <div className="relative w-full h-full min-h-[290px] sm:min-h-[360px] bg-[#0C1524] overflow-hidden select-none">
      {/* Subtle radial glow centered near Togo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_62%_68%,rgba(254,198,6,0.14)_0%,rgba(12,21,36,0)_52%)] pointer-events-none"
      />

      {/* Quiet corner context captions */}
      <div className="pointer-events-none absolute top-4 left-5 right-5 z-10 flex items-center justify-between gap-4 text-[11px] font-mono text-slate-400">
        <span className="truncate">
          {lang === 'en' ? 'West Africa Schematic' : 'Schéma Afrique de l’Ouest'}
        </span>
        <span className="hidden sm:inline whitespace-nowrap text-slate-300">
          {activeNode.countryLabel}
        </span>
      </div>

      <svg
        viewBox="0 0 520 430"
        className="relative w-full h-full block"
        role="img"
        aria-label={
          lang === 'en'
            ? 'West Africa trade corridor map showing Togo, Ghana, Burkina Faso, and Mali'
            : 'Carte des corridors commerciaux en Afrique de l’Ouest reliant le Togo, le Ghana, le Burkina Faso et le Mali'
        }
      >
        {/* Subtle latitude / longitude grid */}
        <g stroke="#1C2E4A" strokeWidth="1" opacity="0.42">
          <line x1="0" y1="86" x2="520" y2="86" />
          <line x1="0" y1="172" x2="520" y2="172" />
          <line x1="0" y1="258" x2="520" y2="258" />
          <line x1="0" y1="344" x2="520" y2="344" />
          <line x1="104" y1="0" x2="104" y2="430" />
          <line x1="208" y1="0" x2="208" y2="430" />
          <line x1="312" y1="0" x2="312" y2="430" />
          <line x1="416" y1="0" x2="416" y2="430" />
        </g>

        {/* Sea label */}
        <text
          x="278"
          y="412"
          fill="#4B6287"
          fontSize="10.5"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="2.2"
          textAnchor="middle"
        >
          {lang === 'en' ? 'GULF OF GUINEA' : 'GOLFE DE GUINÉE'}
        </text>

        {/* Mali */}
        <path
          d="M 28 32 L 222 18 L 280 58 L 260 112 L 210 132 L 160 148 L 118 175 L 72 180 L 42 150 L 22 92 Z"
          fill={activeNodeId === 'mali' ? '#1E3356' : '#122036'}
          stroke={activeNodeId === 'mali' ? '#fec606' : '#2B4063'}
          strokeWidth={activeNodeId === 'mali' ? '1.8' : '1'}
          className="transition-colors duration-200 cursor-pointer hover:fill-[#1B2F4E]"
          onClick={() => onSelectNode('mali')}
        />

        {/* Burkina Faso */}
        <path
          d="M 192 142 L 260 112 L 320 98 L 352 135 L 336 184 L 274 188 L 222 192 L 184 172 Z"
          fill={activeNodeId === 'burkina' ? '#1E3356' : '#122036'}
          stroke={activeNodeId === 'burkina' ? '#fec606' : '#2B4063'}
          strokeWidth={activeNodeId === 'burkina' ? '1.8' : '1'}
          className="transition-colors duration-200 cursor-pointer hover:fill-[#1B2F4E]"
          onClick={() => onSelectNode('burkina')}
        />

        {/* Côte d'Ivoire context */}
        <path
          d="M 74 198 L 168 188 L 198 242 L 194 378 L 112 388 L 62 332 Z"
          fill="#0E192B"
          stroke="#1F304D"
          strokeWidth="1"
        />

        {/* Ghana */}
        <path
          d="M 198 192 L 298 188 L 304 282 L 318 370 L 258 386 L 194 378 L 198 242 Z"
          fill={activeNodeId === 'ghana' ? '#1E3356' : '#122036'}
          stroke={activeNodeId === 'ghana' ? '#fec606' : '#2B4063'}
          strokeWidth={activeNodeId === 'ghana' ? '1.8' : '1'}
          className="transition-colors duration-200 cursor-pointer hover:fill-[#1B2F4E]"
          onClick={() => onSelectNode('ghana')}
        />

        {/* Togo (home country always highlighted) */}
        <path
          d="M 298 188 L 336 184 L 348 258 L 352 335 L 346 372 L 318 370 L 304 282 Z"
          fill="#22375B"
          stroke="#fec606"
          strokeWidth="1.6"
        />

        {/* Benin context */}
        <path
          d="M 336 184 L 386 158 L 414 218 L 412 358 L 346 372 L 352 335 L 348 258 Z"
          fill="#0E192B"
          stroke="#1F304D"
          strokeWidth="1"
        />

        {/* Nigeria context */}
        <path
          d="M 386 158 L 492 146 L 498 356 L 412 358 L 414 218 Z"
          fill="#0D1727"
          stroke="#1B2A43"
          strokeWidth="1"
        />

        {/* Country labels */}
        <g
          fontFamily="Montserrat, sans-serif"
          fontWeight="600"
          letterSpacing="1.2"
          pointerEvents="none"
        >
          <text
            x="130"
            y="84"
            fontSize="12"
            fill={activeNodeId === 'mali' ? '#ffe066' : '#8BA0C2'}
            textAnchor="middle"
          >
            MALI
          </text>
          <text
            x="275"
            y="156"
            fontSize="10.5"
            fill={activeNodeId === 'burkina' ? '#ffe066' : '#8BA0C2'}
            textAnchor="middle"
          >
            BURKINA FASO
          </text>
          <text
            x="248"
            y="296"
            fontSize="11.5"
            fill={activeNodeId === 'ghana' ? '#ffe066' : '#8BA0C2'}
            textAnchor="middle"
          >
            GHANA
          </text>
          <text x="325" y="264" fontSize="10.5" fill="#FFFFFF" textAnchor="middle">
            TOGO
          </text>
          <text x="132" y="294" fontSize="9.5" fill="#475D80" textAnchor="middle">
            CÔTE D’IVOIRE
          </text>
          <text x="382" y="280" fontSize="9.5" fill="#475D80" textAnchor="middle">
            BÉNIN
          </text>
          <text x="456" y="256" fontSize="9.5" fill="#475D80" textAnchor="middle">
            NIGERIA
          </text>
        </g>

        {/* Cross-border haulage route lines */}
        {corridors.map((node) => {
          if (!node.routePath) return null;
          const isActive = node.id === activeNodeId;
          return (
            <g
              key={node.id}
              className="cursor-pointer"
              onClick={() => onSelectNode(node.id)}
            >
              {/* Wider invisible hit target */}
              <path d={node.routePath} fill="none" stroke="transparent" strokeWidth="18" />
              <path
                d={node.routePath}
                fill="none"
                stroke={isActive ? '#fec606' : '#4C648C'}
                strokeWidth={isActive ? 3.2 : 1.7}
                strokeDasharray={isActive ? 'none' : '5 6'}
                strokeLinecap="round"
                strokeOpacity={isActive ? 0.65 : 0.72}
                className="transition-all duration-200"
              />
              {isActive && (
                <path
                  d={node.routePath}
                  fill="none"
                  stroke="#ffe066"
                  strokeWidth="2.4"
                  strokeDasharray="12 22"
                  strokeLinecap="round"
                  className="animate-corridor-flow"
                />
              )}
            </g>
          );
        })}

        {/* Selectable city & project site pins */}
        {CORRIDOR_NODES.map((node) => {
          const isActive = node.id === activeNodeId;
          const isLome = node.id === 'lome-port';
          return (
            <g
              key={node.id}
              transform={`translate(${node.coordinates.x}, ${node.coordinates.y})`}
              className="cursor-pointer focus:outline-none"
              role="button"
              tabIndex={0}
              aria-label={node.title[lang]}
              onClick={() => onSelectNode(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNode(node.id);
                }
              }}
            >
              <circle
                r={isActive ? 15 : 11}
                fill={isActive ? '#fec606' : '#1E2F4A'}
                fillOpacity={isActive ? 0.28 : 0.5}
                className="transition-all duration-200"
              />
              <circle
                r={isLome ? 6.5 : 5}
                fill={isActive ? '#fec606' : '#CBD5E1'}
                stroke="#0C1524"
                strokeWidth="2"
              />
              {isLome && (
                <text
                  x="13"
                  y="4"
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="600"
                  fill={isActive ? '#ffe066' : '#FFFFFF'}
                >
                  Lomé
                </text>
              )}
              {node.id === 'tabligbo' && (
                <text
                  x="13"
                  y="4"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isActive ? '#ffe066' : '#CBD5E1'}
                >
                  Tabligbo
                </text>
              )}
              {node.id === 'plateaux' && (
                <text
                  x="-13"
                  y="4"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isActive ? '#ffe066' : '#CBD5E1'}
                  textAnchor="end"
                >
                  Plateaux
                </text>
              )}
              {node.id === 'oti' && (
                <text
                  x="13"
                  y="4"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isActive ? '#ffe066' : '#CBD5E1'}
                >
                  Oti
                </text>
              )}
              {node.id === 'burkina' && (
                <text
                  x="12"
                  y="4"
                  fontSize="9"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isActive ? '#ffe066' : '#94A3B8'}
                >
                  Ouaga
                </text>
              )}
              {node.id === 'ghana' && (
                <text
                  x="-12"
                  y="4"
                  fontSize="9"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isActive ? '#ffe066' : '#94A3B8'}
                  textAnchor="end"
                >
                  Accra
                </text>
              )}
              {node.id === 'mali' && (
                <text
                  x="0"
                  y="22"
                  fontSize="9"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isActive ? '#ffe066' : '#94A3B8'}
                  textAnchor="middle"
                >
                  Bamako
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Bottom hint */}
      <p className="pointer-events-none absolute bottom-3.5 left-5 text-[11px] font-mono text-slate-400">
        {lang === 'en' ? 'Click any country or pin' : 'Cliquez sur un pays ou point'}
      </p>
    </div>
  );
}
