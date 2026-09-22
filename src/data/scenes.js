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
 * @property {string} [requires]     - id of another hotspot in the same scene that
 *                                     must already hold ITS correct label before this
 *                                     one is rendered. Used for sequenced placements
 *                                     that occupy the same cx/cy as their prerequisite
 *                                     (e.g. the Air Cooler hotspot only appears, stacked
 *                                     on top, once the CPU hotspot beneath it is correct).
 */

/**
 * @typedef {Object} Scene
 * A single labelling scene comprising a diagram (SVG or photo), hotspots, and labels.
 * @property {string}   id            - Unique kebab-case identifier (e.g. 'motherboard').
 * @property {string}   title         - Tab label and Results section heading.
 * @property {string}   description   - Instruction sentence shown above the scene view.
 * @property {string}   [svgComponent] - Name of the SVG React component to render
 *                                      (must be a key of the svgMap in SceneView).
 *                                      Omit when `image` is used instead.
 * @property {string}   [image]       - Path to a photographic diagram (under `public/`)
 *                                      to render in place of an SVG component. When set,
 *                                      this takes precedence over `svgComponent`.
 * @property {number}   viewBoxWidth  - Width of the SVG viewBox, or the source image's
 *                                      natural pixel width — used by SceneView to convert
 *                                      hotspot cx/cy values to percentage positions.
 * @property {number}   viewBoxHeight - Height of the SVG viewBox, or the source image's
 *                                      natural pixel height; same purpose as above.
 * @property {Hotspot[]} hotspots     - Array of drop-target definitions.
 * @property {Label[]}  labels        - Full pool of labels for this scene, including
 *                                      distractors that have no matching hotspot.
 */

/** @type {Scene[]} */
export const scenes = [
  {
    id: 'motherboard',
    title: 'Scene 1: Inside the PC',
    description: 'Drag each label from the bank below onto the correct socket or slot on the motherboard photo.',
    image: '/motherboard.png',
    viewBoxWidth: 517,
    viewBoxHeight: 512,
    hotspots: [
      // cx/cy target the empty socket/slot for each component on the bare board
      // photo (public/motherboard.png, 517×512px — no CPU/RAM/GPU/cooler/NVMe fitted).
      { id: 'hs-mobo',   correctLabelId: 'lbl-mobo',   cx: 185, cy: 75,  hint: 'The main circuit board everything connects to' },
      { id: 'hs-cpu',    correctLabelId: 'lbl-cpu',    cx: 268, cy: 178, hint: 'This socket holds the main processor — fetch, decode, execute' },
      // Shares the CPU's coordinates and only appears once the CPU is correctly
      // placed there — see SceneView's requires-gating logic.
      { id: 'hs-cooler', correctLabelId: 'lbl-cooler', cx: 268, cy: 178, hint: 'Now place the cooler on top to stop the CPU overheating', requires: 'hs-cpu' },
      { id: 'hs-ram',    correctLabelId: 'lbl-ram',    cx: 393, cy: 193, hint: 'These slots hold the volatile working memory for the OS and apps' },
      { id: 'hs-gpu',    correctLabelId: 'lbl-gpu',    cx: 180, cy: 328, hint: 'The top PCIe x16 slot — a parallel processor for graphics would slot in here' },
      { id: 'hs-nvme',   correctLabelId: 'lbl-nvme',   cx: 102, cy: 291, hint: 'This M.2 slot takes ultra-fast storage — connects via PCIe, not SATA' },
      { id: 'hs-cmos',   correctLabelId: 'lbl-cmos',   cx: 322, cy: 366, hint: 'Small coin cell — keeps BIOS settings alive' },
      { id: 'hs-psu',    correctLabelId: 'lbl-psu',    cx: 482, cy: 190, hint: '24-pin connector — delivers power from the PSU' },
      { id: 'hs-nic',    correctLabelId: 'lbl-nic',    cx: 180, cy: 453, hint: 'Network interface — slots into a PCIe expansion slot' },
      { id: 'hs-usb',    correctLabelId: 'lbl-usb',    cx: 122, cy: 410, hint: 'Internal header — connects the case’s front-panel USB ports' },
      { id: 'hs-sata',   correctLabelId: 'lbl-sata',   cx: 430, cy: 485, hint: 'Connects hard drives and SSDs to the motherboard via a SATA cable' },
      { id: 'hs-heatsink', correctLabelId: 'lbl-heatsink', cx: 420, cy: 390, hint: 'Passively cools the chipset beneath it — no fan needed' },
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
      { id: 'lbl-usb',    text: 'USB Connector' },
      { id: 'lbl-sata',   text: 'SATA Connector' },
      { id: 'lbl-heatsink', text: 'Chipset Heatsink' },
      { id: 'lbl-d1',     text: 'Sound Card' },
      { id: 'lbl-d2',     text: 'Wi-Fi Antenna Header' },
      { id: 'lbl-d3',     text: 'Power Button Header' },
    ],
  },
  {
    id: 'peripherals',
    title: 'Scene 2: External Peripherals',
    description: 'Drag each label onto the correct external device or port in the photo.',
    image: '/PC_and_Peripherals.png',
    viewBoxWidth: 1536,
    viewBoxHeight: 1024,
    hotspots: [
      // cx/cy target each device/port on the desk photo (public/PC_and_Peripherals.png,
      // 1536×1024px). No rear I/O is visible in this front-facing shot, so there is no
      // Ethernet Port hotspot in this scene.
      { id: 'hs-vdu',      correctLabelId: 'lbl-vdu',      cx: 840,  cy: 240, hint: 'Visual Display Unit — an output device' },
      { id: 'hs-keyboard', correctLabelId: 'lbl-keyboard', cx: 640,  cy: 820, hint: 'The most common input device' },
      { id: 'hs-mouse',    correctLabelId: 'lbl-mouse',    cx: 1250, cy: 885, hint: 'Translates movement into cursor coordinates' },
      { id: 'hs-speakers', correctLabelId: 'lbl-speakers', cx: 355,  cy: 585, hint: 'Audio output — converts digital to sound waves' },
      { id: 'hs-barcode',  correctLabelId: 'lbl-barcode',  cx: 1370, cy: 480, hint: 'Reads reflected laser from printed patterns' },
      { id: 'hs-usb',      correctLabelId: 'lbl-usb',      cx: 123,  cy: 357, hint: 'Universal Serial Bus port on the PC case' },
      { id: 'hs-case',     correctLabelId: 'lbl-case',     cx: 137,  cy: 665, hint: 'Houses the motherboard, CPU, storage and PSU — the computer itself' },
    ],
    labels: [
      { id: 'lbl-vdu',      text: 'VDU (Monitor)' },
      { id: 'lbl-keyboard', text: 'Keyboard' },
      { id: 'lbl-mouse',    text: 'Mouse' },
      { id: 'lbl-speakers', text: 'Speakers' },
      { id: 'lbl-barcode',  text: 'Barcode Scanner' },
      { id: 'lbl-usb',      text: 'USB Port' },
      { id: 'lbl-case',     text: 'System Unit (PC Case)' },
      { id: 'lbl-d3',       text: 'Webcam' },
      { id: 'lbl-d4',       text: 'Microphone' },
    ],
  },
  {
    id: 'storage',
    title: 'Scene 3: Storage Devices',
    description: 'Drag the correct label onto each type of storage device shown in the photo.',
    image: '/Storage_Devices.png',
    viewBoxWidth: 1536,
    viewBoxHeight: 1024,
    hotspots: [
      // cx/cy target each device on the desk photo (public/Storage_Devices.png,
      // 1536×1024px), left to right: HDD, SATA SSD, M.2 NVMe, DVD-ROM drive.
      { id: 'hs-hdd',     correctLabelId: 'lbl-hdd',     cx: 290,  cy: 510, hint: 'Spinning platters, read/write head, magnetic storage' },
      { id: 'hs-ssd',     correctLabelId: 'lbl-ssd',     cx: 645,  cy: 560, hint: 'NAND flash, no moving parts, SATA interface' },
      { id: 'hs-nvme2',   correctLabelId: 'lbl-nvme2',   cx: 888,  cy: 580, hint: 'M.2 form factor, PCIe interface, very fast' },
      { id: 'hs-optical', correctLabelId: 'lbl-optical', cx: 1260, cy: 500, hint: 'Laser reads pits and lands on a spinning disc' },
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
