/**
 * @fileoverview StorageSVG — hand-authored SVG schematic showing four storage
 * device types side by side for the "Storage Devices" label scene. The diagram
 * is purely decorative/educational; interactivity is overlaid by SceneView.
 * The viewBox is 900×420 and all hotspot cx/cy coordinates in scenes.js are
 * expressed in those units.
 * @module StorageSVG
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

/**
 * @component StorageSVG
 * @description Purely presentational SVG schematic of four storage device types
 * arranged horizontally from left to right: a 3.5" HDD (with spinning platters
 * and a read/write arm), a 2.5" SATA SSD (with NAND chips and controller), an
 * M.2 NVMe stick (slightly rotated for visual distinction), and a DVD-ROM drive
 * bay (with an optical disc rendered using a radial gradient). Speed annotations
 * in MB/s are included beneath each device for educational context.
 *
 * The component accepts no props. It scales with its container via
 * `width="100%" height="100%"` and `preserveAspectRatio="xMidYMid meet"`.
 *
 * @returns {JSX.Element} An `<svg>` element with viewBox "0 0 900 420".
 *
 * @example
 * // Rendered by SceneView when scene.svgComponent === 'StorageSVG':
 * <StorageSVG />
 */
export default function StorageSVG() {
  return (
    <svg
      viewBox="0 0 900 420"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="disc-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c0c0c0"/>
          <stop offset="40%" stopColor="#8090a0"/>
          <stop offset="70%" stopColor="#6070a0"/>
          <stop offset="100%" stopColor="#4050a0"/>
        </radialGradient>
      </defs>

      {/* Surface */}
      <rect x="0" y="0" width="900" height="420" fill="#141e2b"/>
      <rect x="0" y="330" width="900" height="90" fill="#0f1823"/>

      {/* ===== HDD ===== */}
      <rect x="30" y="80" width="200" height="145" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="2" rx="3"/>
      <rect x="38" y="88" width="184" height="10" fill="#2a3a4a" rx="1"/>
      <rect x="50" y="105" width="140" height="100" fill="#2a3a4a" rx="2"/>
      <circle cx="130" cy="153" r="48" fill="#4a5a6a" stroke="#5a6a7a" strokeWidth="1"/>
      <circle cx="130" cy="153" r="38" fill="#3a4a5a" stroke="#4a5a6a" strokeWidth="1"/>
      <circle cx="130" cy="153" r="28" fill="#4a5a6a" stroke="#5a6a7a" strokeWidth="1"/>
      <circle cx="130" cy="153" r="18" fill="#3a4a5a" stroke="#4a5a6a" strokeWidth="1"/>
      <circle cx="130" cy="153" r="8" fill="#5a6a7a"/>
      <circle cx="130" cy="153" r="3" fill="#2a3a4a"/>
      <line x1="180" y1="112" x2="143" y2="148" stroke="#8a9aaa" strokeWidth="3"/>
      <ellipse cx="143" cy="150" rx="5" ry="3" fill="#aabaca" transform="rotate(-45 143 150)"/>
      <circle cx="40" cy="90" r="4" fill="#141e2b" stroke="#5a6a7a" strokeWidth="1"/>
      <circle cx="220" cy="90" r="4" fill="#141e2b" stroke="#5a6a7a" strokeWidth="1"/>
      <circle cx="40" cy="215" r="4" fill="#141e2b" stroke="#5a6a7a" strokeWidth="1"/>
      <circle cx="220" cy="215" r="4" fill="#141e2b" stroke="#5a6a7a" strokeWidth="1"/>
      <rect x="195" y="165" width="20" height="8" fill="#c0a020" stroke="#a08010" strokeWidth="1" rx="1"/>
      <rect x="195" y="178" width="25" height="8" fill="#c0a020" stroke="#a08010" strokeWidth="1" rx="1"/>

      {/* ===== SSD (2.5") ===== */}
      <rect x="255" y="108" width="190" height="100" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="2" rx="3"/>
      <rect x="265" y="116" width="170" height="84" fill="#424f5f" rx="2"/>
      <rect x="310" y="133" width="42" height="32" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1" rx="2"/>
      <text x="331" y="152" fill="#5a6a7a" fontSize="8" fontFamily="Trebuchet MS" textAnchor="middle">CTRL</text>
      <rect x="268" y="133" width="36" height="26" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1" rx="1"/>
      <rect x="268" y="165" width="36" height="26" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1" rx="1"/>
      <rect x="360" y="133" width="36" height="26" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1" rx="1"/>
      <rect x="360" y="165" width="36" height="26" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1" rx="1"/>
      <text x="282" y="148" fill="#5a6a7a" fontSize="7" fontFamily="Trebuchet MS" textAnchor="middle">NAND</text>
      <text x="282" y="180" fill="#5a6a7a" fontSize="7" fontFamily="Trebuchet MS" textAnchor="middle">NAND</text>
      <text x="378" y="148" fill="#5a6a7a" fontSize="7" fontFamily="Trebuchet MS" textAnchor="middle">NAND</text>
      <text x="378" y="180" fill="#5a6a7a" fontSize="7" fontFamily="Trebuchet MS" textAnchor="middle">NAND</text>
      <rect x="435" y="140" width="16" height="30" fill="#c0a020" stroke="#a08010" strokeWidth="1" rx="1"/>
      <circle cx="265" cy="118" r="3" fill="#141e2b" stroke="#5a6a7a" strokeWidth="1"/>
      <circle cx="435" cy="118" r="3" fill="#141e2b" stroke="#5a6a7a" strokeWidth="1"/>

      {/* ===== NVMe M.2 Drive ===== */}
      <g transform="rotate(-2, 560, 169)">
        <rect x="480" y="155" width="160" height="28" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1.5" rx="2"/>
        {Array.from({length: 10}, (_, i) => (
          <rect key={i} x={629 + i*3} y="160" width="2" height="18" fill="#c0a020"/>
        ))}
        <rect x="618" y="155" width="8" height="8" fill="#141e2b"/>
        <rect x="520" y="160" width="24" height="18" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="0.5" rx="1"/>
        <text x="532" y="172" fill="#5a6a7a" fontSize="7" fontFamily="Trebuchet MS" textAnchor="middle">CTRL</text>
        <rect x="548" y="159" width="30" height="16" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="0.5" rx="1"/>
        <rect x="583" y="159" width="30" height="16" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="0.5" rx="1"/>
        <circle cx="487" cy="169" r="4" fill="#141e2b" stroke="#5a6a7a" strokeWidth="1"/>
      </g>

      {/* ===== DVD-ROM Drive ===== */}
      <rect x="660" y="75" width="230" height="110" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="2" rx="2"/>
      <rect x="660" y="100" width="22" height="60" fill="#424f5f" stroke="#5a6a7a" strokeWidth="1"/>
      <rect x="664" y="118" width="10" height="6" fill="#2a3a4a" rx="2" stroke="#5a6a7a" strokeWidth="0.5"/>
      <circle cx="669" cy="134" r="3" fill="#00d4ff" opacity="0.7"/>
      <rect x="688" y="82" width="195" height="94" fill="#323f50" rx="2"/>
      <ellipse cx="775" cy="130" rx="55" ry="40" fill="url(#disc-grad)" opacity="0.9"/>
      <ellipse cx="775" cy="130" rx="40" ry="29" fill="#7080a0" opacity="0.6"/>
      <ellipse cx="775" cy="130" rx="25" ry="18" fill="#9090b0" opacity="0.5"/>
      <ellipse cx="775" cy="130" rx="10" ry="7" fill="#c0c0d0"/>
      <circle cx="775" cy="130" r="4" fill="#141e2b"/>
      <ellipse cx="775" cy="130" rx="20" ry="14" fill="none" stroke="#8090a0" strokeWidth="0.5" strokeDasharray="2,2"/>
      <rect x="855" y="110" width="30" height="15" fill="#c0a020" stroke="#a08010" strokeWidth="1" rx="1"/>

      {/* Section labels */}
      <text x="130" y="290" fill="#5a6a7a" fontSize="10" fontFamily="Trebuchet MS" textAnchor="middle">~100-200 MB/s</text>
      <text x="350" y="290" fill="#5a6a7a" fontSize="10" fontFamily="Trebuchet MS" textAnchor="middle">~400-600 MB/s</text>
      <text x="560" y="290" fill="#5a6a7a" fontSize="10" fontFamily="Trebuchet MS" textAnchor="middle">3,000-7,000+ MB/s</text>
      <text x="775" y="290" fill="#5a6a7a" fontSize="10" fontFamily="Trebuchet MS" textAnchor="middle">~11 MB/s</text>
    </svg>
  );
}
