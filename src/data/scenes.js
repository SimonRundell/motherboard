/**
 * @fileoverview Scene data for the Label phase. Defines the three drag-and-drop
 * scenes (Motherboard, Peripherals, Storage). Each scene declares which SVG
 * component to render, the hotspot positions expressed in SVG viewBox
 * coordinates, and the full pool of labels (correct + distractors) from which
 * the student must choose.
 * @module scenes
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

/**
 * @typedef {Object} Label
 * A draggable label chip shown in the label bank.
 * @property {string} id   - Unique identifier (e.g. 'lbl-cpu'). Must match
 *                           the correctLabelId of exactly one hotspot in the
 *                           same scene.
 * @property {string} text - Human-readable text rendered on the chip
 *                           (e.g. 'CPU (Processor)').
 */

/**
 * @typedef {Object} Hotspot
 * A drop-target zone overlaid on the SVG diagram.
 * @property {string} id             - Unique identifier (e.g. 'hs-cpu').
 * @property {string} correctLabelId - The id of the Label that must be placed
 *                                     here for the answer to be marked correct.
 * @property {number} cx             - Horizontal centre in SVG viewBox units.
 * @property {number} cy             - Vertical centre in SVG viewBox units.
 * @property {string} hint           - Short tooltip text describing the component
 *                                     (shown on hover and used in Results feedback).
 */

/**
 * @typedef {Object} Scene
 * A single labelling scene comprising an SVG diagram, hotspots, and labels.
 * @property {string}   id            - Unique kebab-case identifier (e.g. 'motherboard').
 * @property {string}   title         - Tab label and Results section heading.
 * @property {string}   description   - Instruction sentence shown above the scene view.
 * @property {string}   svgComponent  - Name of the SVG React component to render
 *                                      (must be a key of the svgMap in SceneView).
 * @property {number}   viewBoxWidth  - Width of the SVG viewBox; used by SceneView to
 *                                      convert hotspot cx/cy values to percentage positions.
 * @property {number}   viewBoxHeight - Height of the SVG viewBox; same purpose as above.
 * @property {Hotspot[]} hotspots     - Array of drop-target definitions.
 * @property {Label[]}  labels        - Full pool of labels for this scene, including
 *                                      distractors that have no matching hotspot.
 */

/** @type {Scene[]} */
export const scenes = [
  {
    id: 'motherboard',
    title: 'Scene 1: Inside the PC',
    description: 'Drag each label from the bank below onto the correct component in the motherboard diagram.',
    svgComponent: 'MotherboardSVG',
    viewBoxWidth: 900,
    viewBoxHeight: 580,
    hotspots: [
      // cx/cy target the visual centre of each drawn component (viewBox 900×580)
      { id: 'hs-mobo',   correctLabelId: 'lbl-mobo',   cx: 720, cy: 480, hint: 'The main circuit board everything connects to' },
      { id: 'hs-cpu',    correctLabelId: 'lbl-cpu',    cx: 210, cy: 230, hint: 'The main processor — fetch, decode, execute' },
      { id: 'hs-cooler', correctLabelId: 'lbl-cooler', cx: 210, cy: 110, hint: 'Keeps the processor from overheating' },
      { id: 'hs-ram',    correctLabelId: 'lbl-ram',    cx: 375, cy: 195, hint: 'Volatile working memory for the OS and apps' },
      { id: 'hs-gpu',    correctLabelId: 'lbl-gpu',    cx: 305, cy: 337, hint: 'Parallel processor for graphics — slots into PCIe x16' },
      { id: 'hs-nvme',   correctLabelId: 'lbl-nvme',   cx: 580, cy: 267, hint: 'Ultra-fast storage — connects via PCIe, not SATA' },
      { id: 'hs-cmos',   correctLabelId: 'lbl-cmos',   cx: 680, cy: 185, hint: 'Small coin cell — keeps BIOS settings alive' },
      { id: 'hs-psu',    correctLabelId: 'lbl-psu',    cx: 762, cy: 135, hint: '24-pin connector — delivers power from the PSU' },
      { id: 'hs-nic',    correctLabelId: 'lbl-nic',    cx: 200, cy: 431, hint: 'Network interface — slots into a shorter PCIe slot' },
    ],
    labels: [
      { id: 'lbl-mobo',   text: 'Motherboard' },
      { id: 'lbl-cpu',    text: 'CPU (Processor)' },
      { id: 'lbl-cooler', text: 'Air Cooler' },
      { id: 'lbl-ram',    text: 'RAM' },
      { id: 'lbl-gpu',    text: 'GPU' },
      { id: 'lbl-nvme',   text: 'NVMe Drive (M.2)' },
      { id: 'lbl-cmos',   text: 'CMOS Battery' },
      { id: 'lbl-psu',    text: 'PSU Connector' },
      { id: 'lbl-nic',    text: 'NIC (PCI Card)' },
      { id: 'lbl-d1',     text: 'Sound Card' },
      { id: 'lbl-d2',     text: 'USB Hub' },
    ],
  },
  {
    id: 'peripherals',
    title: 'Scene 2: External Peripherals',
    description: 'Drag each label onto the correct external device or port in the diagram.',
    svgComponent: 'PeripheralsSVG',
    viewBoxWidth: 900,
    viewBoxHeight: 520,
    hotspots: [
      // cx/cy target the visual centre of each drawn component (viewBox 900×520)
      { id: 'hs-vdu',      correctLabelId: 'lbl-vdu',      cx: 450, cy: 130, hint: 'Visual Display Unit — an output device' },
      { id: 'hs-keyboard', correctLabelId: 'lbl-keyboard', cx: 420, cy: 404, hint: 'The most common input device' },
      { id: 'hs-mouse',    correctLabelId: 'lbl-mouse',    cx: 670, cy: 408, hint: 'Translates movement into cursor coordinates' },
      { id: 'hs-speakers', correctLabelId: 'lbl-speakers', cx: 107, cy: 268, hint: 'Audio output — converts digital to sound waves' },
      { id: 'hs-barcode',  correctLabelId: 'lbl-barcode',  cx: 93,  cy: 407, hint: 'Reads reflected laser from printed patterns' },
      { id: 'hs-usb',      correctLabelId: 'lbl-usb',      cx: 112, cy: 204, hint: 'Universal Serial Bus port on the PC case' },
      { id: 'hs-eth',      correctLabelId: 'lbl-eth',      cx: 113, cy: 276, hint: 'RJ-45 port — wired network connection' },
    ],
    labels: [
      { id: 'lbl-vdu',      text: 'VDU (Monitor)' },
      { id: 'lbl-keyboard', text: 'Keyboard' },
      { id: 'lbl-mouse',    text: 'Mouse' },
      { id: 'lbl-speakers', text: 'Speakers' },
      { id: 'lbl-barcode',  text: 'Barcode Scanner' },
      { id: 'lbl-usb',      text: 'USB Port' },
      { id: 'lbl-eth',      text: 'Ethernet Port (NIC)' },
      { id: 'lbl-d3',       text: 'Webcam' },
      { id: 'lbl-d4',       text: 'Microphone' },
    ],
  },
  {
    id: 'storage',
    title: 'Scene 3: Storage Devices',
    description: 'Drag the correct label onto each type of storage device shown.',
    svgComponent: 'StorageSVG',
    viewBoxWidth: 900,
    viewBoxHeight: 420,
    hotspots: [
      // cx/cy target the visual centre of each drawn device (viewBox 900×420)
      { id: 'hs-hdd',     correctLabelId: 'lbl-hdd',     cx: 130, cy: 152, hint: 'Spinning platters, read/write head, magnetic storage' },
      { id: 'hs-ssd',     correctLabelId: 'lbl-ssd',     cx: 350, cy: 158, hint: 'NAND flash, no moving parts, SATA interface' },
      { id: 'hs-nvme2',   correctLabelId: 'lbl-nvme2',   cx: 560, cy: 169, hint: 'M.2 form factor, PCIe interface, very fast' },
      { id: 'hs-optical', correctLabelId: 'lbl-optical', cx: 775, cy: 130, hint: 'Laser reads pits and lands on a spinning disc' },
    ],
    labels: [
      { id: 'lbl-hdd',     text: 'HDD (Magnetic)' },
      { id: 'lbl-ssd',     text: 'SSD (Solid State)' },
      { id: 'lbl-nvme2',   text: 'NVMe Drive' },
      { id: 'lbl-optical', text: 'DVD-ROM (Optical)' },
      { id: 'lbl-d5',      text: 'USB Flash Drive' },
      { id: 'lbl-d6',      text: 'Memory Card (SD)' },
    ],
  },
];
