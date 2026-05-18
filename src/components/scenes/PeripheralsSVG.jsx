/**
 * @fileoverview PeripheralsSVG — hand-authored SVG schematic of a desktop
 * peripherals setup for the "External Peripherals" label scene. The diagram is
 * purely decorative/educational; interactivity is overlaid by SceneView.
 * The viewBox is 900×520 and all hotspot cx/cy coordinates in scenes.js are
 * expressed in those units.
 * @module PeripheralsSVG
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

/**
 * @component PeripheralsSVG
 * @description Purely presentational SVG schematic of a desktop peripherals
 * setup viewed from the front. Includes: a PC tower case with front USB ports
 * and rear I/O ports (USB and Ethernet), a widescreen monitor (VDU) with a
 * gradient screen, a full-size keyboard, a mouse, a left/right stereo speaker
 * pair, and a handheld barcode scanner with a red laser line. A desk surface
 * and connecting cables are drawn for context.
 *
 * The component accepts no props. It scales with its container via
 * `width="100%" height="100%"` and `preserveAspectRatio="xMidYMid meet"`.
 *
 * @returns {JSX.Element} An `<svg>` element with viewBox "0 0 900 520".
 *
 * @example
 * // Rendered by SceneView when scene.svgComponent === 'PeripheralsSVG':
 * <PeripheralsSVG />
 */
export default function PeripheralsSVG() {
  return (
    <svg
      viewBox="0 0 900 520"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Desk surface */}
      <rect x="0" y="358" width="900" height="12" fill="#3a3028" rx="2"/>
      <rect x="0" y="370" width="900" height="150" fill="#2a2018"/>

      {/* ---- PC TOWER (left) ---- */}
      <rect x="20" y="150" width="85" height="210" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1.5" rx="4"/>
      {/* Power button */}
      <circle cx="62" cy="172" r="8" fill="#00d4ff" opacity="0.8"/>
      <circle cx="62" cy="172" r="5" fill="#00d4ff"/>
      {/* Front USB ports */}
      <rect x="47" y="192" width="12" height="6" fill="#111" rx="1"/>
      <rect x="47" y="204" width="12" height="6" fill="#111" rx="1"/>
      {/* Ventilation slots */}
      {[0,1,2,3,4,5].map(i => (
        <rect key={i} x="38" y={290 + i*8} width="30" height="3" fill="#1a2a3a" rx="1"/>
      ))}
      {/* Drive bay cover */}
      <rect x="35" y="230" width="36" height="25" fill="#232f3e" stroke="#3a4a5a" strokeWidth="1" rx="1"/>
      {/* Back I/O ports (right side of tower) — spread vertically for clear hotspot separation */}
      <rect x="105" y="198" width="14" height="12" fill="#00d4ff44" stroke="#00d4ff" strokeWidth="1" rx="1"/>
      <rect x="105" y="270" width="16" height="13" fill="#5a5a8a44" stroke="#6a6a9a" strokeWidth="1" rx="1"/>
      <rect x="105" y="300" width="14" height="8" fill="#3a4a5a" rx="1"/>
      <rect x="105" y="315" width="14" height="8" fill="#3a4a5a" rx="1"/>

      {/* Cable from tower to monitor */}
      <path d="M 105 200 Q 200 180 300 170" fill="none" stroke="#5a6a7a" strokeWidth="2" strokeDasharray="4,2"/>

      {/* ---- MONITOR / VDU ---- */}
      <rect x="300" y="30" width="300" height="200" fill="#1a1a2a" stroke="#3a4a5a" strokeWidth="2" rx="6"/>
      {/* Screen area */}
      <defs>
        <linearGradient id="screen-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a1a2a"/>
          <stop offset="100%" stopColor="#1a3a4a"/>
        </linearGradient>
      </defs>
      <rect x="312" y="42" width="276" height="175" fill="url(#screen-grad)" rx="2"/>
      {/* Screen glow content */}
      <rect x="320" y="50" width="260" height="3" fill="#00d4ff" opacity="0.15"/>
      <rect x="320" y="60" width="220" height="3" fill="#00d4ff" opacity="0.1"/>
      <rect x="320" y="70" width="240" height="3" fill="#00d4ff" opacity="0.08"/>
      <rect x="320" y="80" width="200" height="3" fill="#00d4ff" opacity="0.06"/>
      <rect x="312" y="42" width="276" height="175" fill="none" stroke="#0a1525" strokeWidth="2"/>
      {/* Power LED */}
      <circle cx="580" cy="212" r="3" fill="#00e676" opacity="0.8"/>
      {/* Monitor stand neck */}
      <rect x="442" y="230" width="16" height="60" fill="#2a3a4a"/>
      {/* Stand base */}
      <rect x="410" y="290" width="80" height="12" fill="#2a3a4a" rx="4"/>

      {/* ---- KEYBOARD ---- */}
      <rect x="240" y="368" width="360" height="72" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1.5" rx="5"/>
      {/* Key rows */}
      {[0,1,2,3].map(row => (
        Array.from({length: row === 3 ? 8 : 14}, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={row === 3 ? 290 + col*28 : 248 + col*23}
            y={376 + row*15}
            width={row === 3 ? 24 : 19}
            height={11}
            fill="#3a4a5a"
            stroke="#4a5a6a"
            strokeWidth="0.5"
            rx="2"
          />
        ))
      ))}
      {/* Space bar */}
      <rect x="310" y="427" width="160" height="10" fill="#3a4a5a" stroke="#4a5a6a" strokeWidth="0.5" rx="2"/>

      {/* ---- MOUSE ---- */}
      <ellipse cx="670" cy="408" rx="28" ry="35" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1.5"/>
      {/* Click division */}
      <line x1="670" y1="375" x2="670" y2="400" stroke="#5a6a7a" strokeWidth="1"/>
      {/* Left click highlight */}
      <ellipse cx="656" cy="386" rx="12" ry="10" fill="#323f52" opacity="0.6"/>
      {/* Scroll wheel */}
      <rect x="665" y="382" width="10" height="14" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="1" rx="3"/>
      {/* Side button */}
      <rect x="644" y="400" width="8" height="6" fill="#3a4a5a" rx="1"/>

      {/* ---- LEFT SPEAKER ---- */}
      <rect x="80" y="215" width="55" height="120" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1.5" rx="4"/>
      {/* Speaker driver cone */}
      <circle cx="107" cy="268" r="22" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="1"/>
      <circle cx="107" cy="268" r="15" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1"/>
      <circle cx="107" cy="268" r="8" fill="#3a4a5a"/>
      <circle cx="107" cy="268" r="3" fill="#2a3a4a"/>
      {/* Tweeter */}
      <circle cx="107" cy="228" r="8" fill="#3a4a5a" stroke="#4a5a6a" strokeWidth="1"/>
      <circle cx="107" cy="228" r="4" fill="#2a3a4a"/>
      {/* Cable */}
      <path d="M 107 335 Q 110 355 125 368" fill="none" stroke="#5a6a7a" strokeWidth="1.5"/>

      {/* ---- RIGHT SPEAKER (mirror) ---- */}
      <rect x="770" y="215" width="55" height="120" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1.5" rx="4"/>
      <circle cx="797" cy="268" r="22" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="1"/>
      <circle cx="797" cy="268" r="15" fill="#2a3a4a" stroke="#4a5a6a" strokeWidth="1"/>
      <circle cx="797" cy="268" r="8" fill="#3a4a5a"/>
      <circle cx="797" cy="268" r="3" fill="#2a3a4a"/>
      <circle cx="797" cy="228" r="8" fill="#3a4a5a" stroke="#4a5a6a" strokeWidth="1"/>
      <circle cx="797" cy="228" r="4" fill="#2a3a4a"/>
      <path d="M 797 335 Q 790 355 770 368" fill="none" stroke="#5a6a7a" strokeWidth="1.5"/>

      {/* ---- BARCODE SCANNER ---- */}
      <rect x="78" y="390" width="35" height="90" fill="#3a4a5a" stroke="#5a6a7a" strokeWidth="1.5" rx="4"/>
      {/* Trigger bump */}
      <rect x="75" y="420" width="8" height="16" fill="#4a5a6a" rx="2"/>
      {/* Head */}
      <rect x="66" y="368" width="55" height="25" fill="#4a5a6a" stroke="#5a6a7a" strokeWidth="1.5" rx="3"/>
      {/* Red laser line */}
      <line x1="66" y1="380" x2="20" y2="375" stroke="#ff3030" strokeWidth="1.5" opacity="0.8" strokeDasharray="2,1"/>

      {/* Cables */}
      <path d="M 240 405 Q 200 400 105 360" fill="none" stroke="#5a6a7a" strokeWidth="1.5"/>
      <path d="M 645 435 Q 600 450 560 445 Q 450 445 440 440" fill="none" stroke="#5a6a7a" strokeWidth="1.5"/>
      <path d="M 113 477 Q 110 490 108 500" fill="none" stroke="#5a6a7a" strokeWidth="1.5"/>
    </svg>
  );
}
