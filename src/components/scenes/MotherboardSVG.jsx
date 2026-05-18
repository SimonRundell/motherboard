/**
 * @fileoverview MotherboardSVG — hand-authored SVG schematic of an ATX
 * motherboard interior for the "Inside the PC" label scene. The diagram is
 * purely decorative/educational; all interactivity (hotspot markers) is
 * overlaid by SceneView. The viewBox is 900×580 and all hotspot cx/cy
 * coordinates in scenes.js are expressed in those units.
 * @module MotherboardSVG
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

/**
 * @component MotherboardSVG
 * @description Purely presentational SVG schematic of an ATX motherboard.
 * Renders a PCB background with a grid pattern, I/O shield port cut-outs,
 * CPU socket, CPU air-cooler fan, four DIMM RAM slots, a GPU card in the
 * PCIe x16 slot, a NIC card in a PCIe x1 slot, an M.2 NVMe stick, a CMOS
 * coin-cell battery, a 24-pin PSU connector, and a chipset IC. Copper trace
 * paths are drawn between key components for visual realism.
 *
 * The component accepts no props — it renders a fixed static diagram that
 * scales with its container via `width="100%" height="100%"` and
 * `preserveAspectRatio="xMidYMid meet"`.
 *
 * @returns {JSX.Element} An `<svg>` element with viewBox "0 0 900 580".
 *
 * @example
 * // Rendered by SceneView when scene.svgComponent === 'MotherboardSVG':
 * <MotherboardSVG />
 */
export default function MotherboardSVG() {
  return (
    <svg
      viewBox="0 0 900 580"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="pcb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1f4530" strokeWidth="0.5" opacity="0.6"/>
        </pattern>
        <pattern id="pin-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1" fill="#333"/>
        </pattern>
      </defs>

      {/* PCB Background */}
      <rect x="30" y="30" width="840" height="520" fill="#1a3a2a" stroke="#2a5a3a" strokeWidth="2" rx="4"/>
      <rect x="30" y="30" width="840" height="520" fill="url(#pcb-grid)" opacity="0.7"/>

      {/* Mounting holes */}
      <circle cx="55" cy="55" r="8" fill="#141e2b" stroke="#2a5a3a" strokeWidth="1.5"/>
      <circle cx="845" cy="55" r="8" fill="#141e2b" stroke="#2a5a3a" strokeWidth="1.5"/>
      <circle cx="55" cy="525" r="8" fill="#141e2b" stroke="#2a5a3a" strokeWidth="1.5"/>
      <circle cx="845" cy="525" r="8" fill="#141e2b" stroke="#2a5a3a" strokeWidth="1.5"/>

      {/* I/O Shield ports (left edge) */}
      <rect x="30" y="60" width="22" height="8" fill="#555" rx="1"/>
      <rect x="30" y="74" width="22" height="8" fill="#555" rx="1"/>
      <rect x="30" y="88" width="22" height="12" fill="#4a4a6a" rx="1"/>
      <rect x="30" y="106" width="22" height="8" fill="#555" rx="1"/>
      <rect x="30" y="120" width="22" height="8" fill="#555" rx="1"/>
      <rect x="30" y="134" width="22" height="12" fill="#6a4a4a" rx="1"/>
      <rect x="30" y="152" width="22" height="8" fill="#555" rx="1"/>
      <rect x="30" y="166" width="22" height="8" fill="#555" rx="1"/>
      <text x="52" y="70" fill="#8895a7" fontSize="8" fontFamily="Trebuchet MS">USB</text>
      <text x="52" y="95" fill="#8895a7" fontSize="8" fontFamily="Trebuchet MS">HDMI</text>
      <text x="52" y="140" fill="#8895a7" fontSize="8" fontFamily="Trebuchet MS">Audio</text>

      {/* CPU Socket */}
      <rect x="140" y="160" width="140" height="140" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="2" rx="3"/>
      <rect x="155" y="175" width="110" height="110" fill="url(#pin-dots)" stroke="#333" strokeWidth="1"/>
      <polygon points="140,160 155,160 140,175" fill="#4a5a6a"/>

      {/* Air Cooler (above CPU) */}
      <rect x="148" y="60" width="8" height="90" fill="#5a6a7a" rx="1"/>
      <rect x="158" y="55" width="8" height="95" fill="#5a6a7a" rx="1"/>
      <rect x="168" y="58" width="8" height="92" fill="#5a6a7a" rx="1"/>
      <rect x="248" y="60" width="8" height="90" fill="#5a6a7a" rx="1"/>
      <rect x="258" y="55" width="8" height="95" fill="#5a6a7a" rx="1"/>
      <rect x="268" y="58" width="8" height="92" fill="#5a6a7a" rx="1"/>
      {/* Fan housing circle */}
      <circle cx="210" cy="110" r="58" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="2"/>
      <circle cx="210" cy="110" r="50" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1"/>
      {/* Fan blades */}
      <g transform="translate(210,110)">
        {[0,60,120,180,240,300].map((angle, i) => (
          <path
            key={i}
            d={`M 0 0 Q ${15 * Math.cos((angle-20)*Math.PI/180)} ${15 * Math.sin((angle-20)*Math.PI/180)} ${38 * Math.cos(angle*Math.PI/180)} ${38 * Math.sin(angle*Math.PI/180)} Q ${38 * Math.cos((angle+20)*Math.PI/180)} ${38 * Math.sin((angle+20)*Math.PI/180)} 0 0`}
            fill="#4a5a6a"
            stroke="#5a6a7a"
            strokeWidth="0.5"
          />
        ))}
      </g>
      {/* Fan centre cap */}
      <circle cx="210" cy="110" r="12" fill="#2a3a4a" stroke="#5a6a7a" strokeWidth="1.5"/>
      <circle cx="210" cy="110" r="4" fill="#1a2a3a"/>
      {/* Heatpipes from fan to CPU */}
      <line x1="210" y1="168" x2="210" y2="160" stroke="#b87333" strokeWidth="3"/>
      <line x1="200" y1="168" x2="200" y2="160" stroke="#b87333" strokeWidth="2"/>
      <line x1="220" y1="168" x2="220" y2="160" stroke="#b87333" strokeWidth="2"/>

      {/* RAM Slots (4 DIMM slots) */}
      {[0,1,2,3].map(i => (
        <g key={i}>
          <rect x={320 + i*32} y="120" width="22" height="160" fill={i < 2 ? "#3a4a5a" : "#2a3a4a"} stroke="#5a6a7a" strokeWidth="1.5" rx="1"/>
          <rect x={320 + i*32 + 8} y="272" width="6" height="8" fill="#1a3a2a"/>
          {i < 2 && <rect x={320 + i*32 + 2} y="270" width="18" height="6" fill="#c0a020"/>}
          {i < 2 && <rect x={320 + i*32 + 4} y="140" width="14" height="20" fill="#2a3a4a" rx="1"/>}
          {i < 2 && <rect x={320 + i*32 + 4} y="170" width="14" height="20" fill="#2a3a4a" rx="1"/>}
          {i < 2 && <rect x={320 + i*32 + 4} y="200" width="14" height="20" fill="#2a3a4a" rx="1"/>}
        </g>
      ))}

      {/* Copper traces */}
      <path d="M 280 230 Q 300 230 320 210" fill="none" stroke="#b87333" strokeWidth="1.5" opacity="0.7"/>
      <path d="M 280 250 Q 305 250 320 250" fill="none" stroke="#b87333" strokeWidth="1.5" opacity="0.7"/>
      <path d="M 280 280 Q 380 310 500 380" fill="none" stroke="#b87333" strokeWidth="1.5" opacity="0.6"/>
      <path d="M 280 290 Q 390 330 500 400" fill="none" stroke="#b87333" strokeWidth="1.2" opacity="0.5"/>
      <path d="M 500 440 Q 400 450 390 400" fill="none" stroke="#b87333" strokeWidth="1.2" opacity="0.5"/>

      {/* PCIe x16 Slot (GPU) */}
      <rect x="140" y="380" width="350" height="22" fill="#2a3a4a" stroke="#5a6a7a" strokeWidth="1.5" rx="1"/>
      <rect x="485" y="378" width="8" height="26" fill="#4a5a6a" rx="2"/>
      {/* GPU Card */}
      <rect x="140" y="292" width="330" height="90" fill="#3a3a4a" stroke="#5a5a6a" strokeWidth="1.5" rx="2"/>
      {Array.from({length: 12}, (_, i) => (
        <rect key={i} x={148 + i*25} y="297" width="18" height="82" fill="#2a2a3a" stroke="#4a4a5a" strokeWidth="0.5" rx="1"/>
      ))}
      <circle cx="220" cy="338" r="32" fill="#3a3a4a" stroke="#4a4a5a" strokeWidth="1"/>
      <circle cx="220" cy="338" r="10" fill="#2a2a3a"/>
      <circle cx="350" cy="338" r="28" fill="#3a3a4a" stroke="#4a4a5a" strokeWidth="1"/>
      <circle cx="350" cy="338" r="9" fill="#2a2a3a"/>

      {/* PCIe x1 Slot (NIC) */}
      <rect x="140" y="450" width="130" height="18" fill="#2a3a4a" stroke="#5a6a7a" strokeWidth="1.5" rx="1"/>
      <rect x="140" y="410" width="120" height="42" fill="#2a3a4a" stroke="#5a6a7a" strokeWidth="1.5" rx="2"/>
      <rect x="140" y="415" width="8" height="32" fill="#3a4a5a" rx="1"/>
      <rect x="133" y="422" width="10" height="8" fill="#1a2a3a" rx="1"/>

      {/* M.2 NVMe Slot */}
      <rect x="540" y="280" width="100" height="18" fill="#2a3a4a" stroke="#5a6a7a" strokeWidth="1.5" rx="1"/>
      <rect x="540" y="255" width="80" height="24" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="1" rx="2"/>
      <rect x="610" y="258" width="10" height="18" fill="#c0a020"/>
      <rect x="555" y="260" width="20" height="14" fill="#2a3a4a" rx="1"/>
      <rect x="575" y="259" width="15" height="10" fill="#2a3a4a" rx="1"/>
      <circle cx="545" cy="267" r="4" fill="#141e2b" stroke="#5a6a7a" strokeWidth="1"/>

      {/* CMOS Battery */}
      <circle cx="680" cy="185" r="22" fill="#c0a020" stroke="#a08010" strokeWidth="2"/>
      <circle cx="680" cy="185" r="18" fill="#d4b030" opacity="0.4"/>
      <text x="680" y="190" fill="#5a3a00" fontSize="12" fontFamily="Trebuchet MS" textAnchor="middle" fontWeight="bold">+</text>
      <path d="M 658 185 Q 655 175 660 165 Q 680 158 700 165 Q 705 175 702 185" fill="none" stroke="#4a4a4a" strokeWidth="3"/>

      {/* PSU Connector (24-pin ATX) */}
      <rect x="730" y="80" width="65" height="110" fill="#2a3a4a" stroke="#5a6a7a" strokeWidth="2" rx="2"/>
      {Array.from({length: 4}, (_, row) =>
        Array.from({length: 6}, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={738 + col*9}
            y={90 + row*22}
            width="6" height="14"
            fill="#1a2a3a"
            stroke="#4a5a6a"
            strokeWidth="0.5"
            rx="1"
          />
        ))
      )}
      <rect x="793" y="120" width="8" height="25" fill="#4a5a6a" rx="2"/>

      {/* Chipset */}
      <rect x="500" y="380" width="60" height="60" fill="#2a3a4a" stroke="#5a6a7a" strokeWidth="1.5" rx="2"/>
      <text x="530" y="405" fill="#8895a7" fontSize="9" fontFamily="Trebuchet MS" textAnchor="middle">Chip</text>
      <text x="530" y="418" fill="#8895a7" fontSize="9" fontFamily="Trebuchet MS" textAnchor="middle">set</text>

    </svg>
  );
}
