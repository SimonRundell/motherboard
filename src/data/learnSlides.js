/**
 * @fileoverview Teaching slide data for the Learn phase. Each slide covers one
 * hardware topic aligned to T-Level Digital LO 7.1.2. Slides are displayed as
 * a sequential carousel; subsidiary points render as an accordion inside the
 * slide card.
 * @module learnSlides
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

/**
 * @typedef {Object} SubsidiaryPoint
 * An expandable accordion item within a slide, used for topics that have
 * several distinct sub-categories (e.g. the three CPU performance factors).
 * @property {string} label  - Short heading shown in the collapsed accordion row.
 * @property {string} icon   - Emoji used as a visual icon in the accordion header.
 * @property {string} detail - Full explanatory text revealed when the row is expanded.
 */

/**
 * @typedef {Object} LearnSlide
 * A single teaching slide displayed in the Learn phase carousel.
 * @property {string}                     id                - Unique kebab-case identifier.
 * @property {string}                     title             - Slide heading displayed at the top of the card.
 * @property {string}                     icon              - Emoji used as a decorative icon in the card header.
 * @property {string}                     category          - Topic category badge (e.g. 'Input / Output', 'Processing').
 * @property {string}                     summary           - One or two sentence overview shown beneath the heading.
 * @property {string[]}                   facts             - Bullet-point facts shown as a list; may be empty when
 *                                                           subsidiaryPoints are used instead.
 * @property {string}                     hook              - Memorable analogy or exam tip displayed at the foot of
 *                                                           the card with an amber left-border.
 * @property {SubsidiaryPoint[]|null}     subsidiaryPoints  - Accordion items for slides with sub-topics, or null
 *                                                           when flat bullet facts are sufficient.
 */

/** @type {LearnSlide[]} */
export const learnSlides = [
  {
    id: 'input-devices',
    title: 'Input Devices',
    icon: '⌨️',
    category: 'Input / Output',
    summary: 'Input devices convert real-world actions into digital signals the CPU can process.',
    facts: [
      'Keyboard: a key matrix of switches sends row/column coordinates as electrical signals; the OS driver maps them to characters.',
      'Mouse: an optical sensor takes thousands of photographs per second of the surface beneath it and calculates movement from the differences.',
      'Barcode Scanner: emits a laser or LED beam and reads the reflected light pattern — alternating dark bars and white spaces encode a number in binary widths.',
    ],
    hook: 'Every input device is a translator — converting the physical world into the binary language of computing.',
    subsidiaryPoints: null,
  },
  {
    id: 'output-devices',
    title: 'Output Devices',
    icon: '🖥️',
    category: 'Input / Output',
    summary: 'Output devices convert digital data back into a form humans can perceive.',
    facts: [
      'VDU (Visual Display Unit): a grid of pixels, each made of red, green and blue sub-pixels controlled independently. Resolution (e.g. 1920×1080) = columns × rows of pixels.',
      'Refresh rate (Hz): how many times per second the entire screen redraws. 60Hz = standard; 144Hz = gaming; 240Hz = competitive.',
      'Speakers: a digital audio signal is converted to an analogue voltage, which drives a coil in a magnetic field, moving a cone to create sound pressure waves.',
    ],
    hook: 'If input is listening, output is speaking — and the VDU speaks at 60 times a second.',
    subsidiaryPoints: null,
  },
  {
    id: 'processors',
    title: 'The CPU & Its Features',
    icon: '⚡',
    category: 'Processing',
    summary: 'The CPU (Central Processing Unit) carries out program instructions using the Fetch–Decode–Execute cycle. Three key performance factors are cores, clock speed and cache.',
    facts: [],
    hook: 'Think of cores as chefs, clock speed as how fast each chef works, and cache as the small prep tray at their station — much faster than fetching ingredients from the fridge (RAM).',
    subsidiaryPoints: [
      {
        label: 'Cores',
        icon: '🔢',
        detail: 'Each core is an independent processing unit within the same chip die. A quad-core (4-core) CPU can work on 4 instruction streams simultaneously. More cores improve multitasking and parallel workloads (e.g. video encoding, 3D rendering). Most modern consumer CPUs have 6–16 cores; server CPUs can have 64+.',
      },
      {
        label: 'Clock Speed',
        icon: '⏱',
        detail: 'Measured in GHz (gigahertz = billions of cycles per second). Each cycle, the CPU can perform basic operations. A 3.5 GHz CPU completes up to 3.5 billion cycles per second. Higher clock speed generally means faster single-threaded performance. Thermal limits prevent indefinite increases — hence the move to more cores.',
      },
      {
        label: 'Cache Memory',
        icon: '📦',
        detail: 'Ultra-fast SRAM built directly into the CPU die. Organised in levels: L1 (fastest, ~32–256 KB per core), L2 (medium, ~256 KB–4 MB), L3 (largest, shared by all cores, 8–64 MB). The CPU checks L1 first; a cache miss means fetching from L2, then L3, then RAM — each step is slower. Cache hit rates heavily influence real-world performance.',
      },
    ],
  },
  {
    id: 'main-memory',
    title: 'Main Memory: RAM & ROM',
    icon: '🧠',
    category: 'Memory',
    summary: 'Main memory sits between the CPU and secondary storage, providing fast working space for active programs and data.',
    facts: [],
    hook: 'RAM is your desk — big working space, but cleared when you leave. ROM is a laminated instruction card pinned to the wall — always there, cannot be written over.',
    subsidiaryPoints: [
      {
        label: 'RAM (Random Access Memory)',
        icon: '🔨',
        detail: 'Volatile — loses all data when power is removed. Holds the operating system kernel, running applications and active files. Accessed by the CPU in nanoseconds (much faster than any storage). Measured in GB; 8 GB is a typical minimum, 16–32 GB is common for development or gaming. DDR5 is the current standard in new systems.',
      },
      {
        label: 'ROM (Read-Only Memory)',
        icon: '🔒',
        detail: 'Non-volatile — retains data without power. Stores firmware: the BIOS or UEFI program that runs the moment you press the power button, before any OS loads. It performs POST (Power-On Self Test), detects hardware and then hands control to the bootloader. Modern "ROM" is often flash memory and can be updated (flashed) by the manufacturer.',
      },
    ],
  },
  {
    id: 'secondary-storage',
    title: 'Secondary Storage',
    icon: '💾',
    category: 'Storage',
    summary: 'Non-volatile storage that persists when the power is off. The main trade-off across types is speed vs cost per gigabyte.',
    facts: [],
    hook: 'Magnetic HDDs are filing cabinets; SSDs are a desktop drawer; NVMe is handing someone a sticky note directly — each faster and pricier than the last.',
    subsidiaryPoints: [
      {
        label: 'Magnetic HDD (Hard Disk Drive)',
        icon: '💿',
        detail: 'Spinning aluminium platters coated in a magnetic material. A read/write head on a moving arm magnetises tiny regions to store bits. Sequential speeds: ~100–200 MB/s. Random access is slow due to head seek time (~5–10 ms). Large capacity (up to 20+ TB), low cost per GB (~£0.02/GB). Vulnerable to physical shock while spinning.',
      },
      {
        label: 'Solid State Drive (SSD — SATA)',
        icon: '🗃️',
        detail: 'Uses NAND flash memory chips — no moving parts. Stores charge in floating-gate transistors to represent 0s and 1s. Sequential speeds: 400–600 MB/s (SATA limit). Random access is near-instant. More expensive than HDD (~£0.07/GB). Common form factors: 2.5" SATA or M.2 SATA. Far more shock-resistant than HDD.',
      },
      {
        label: 'NVMe Drive (Non-Volatile Memory Express)',
        icon: '🚀',
        detail: 'Same NAND flash as an SSD but connects via the PCIe bus instead of SATA, removing the SATA bottleneck. Sequential speeds: 3,000–7,000+ MB/s (PCIe Gen 4). Uses the M.2 form factor — a small stick that plugs directly into the motherboard. The OS drive of choice in modern performance systems. ~£0.10/GB.',
      },
      {
        label: 'Optical Drive (DVD-ROM)',
        icon: '📀',
        detail: 'A laser reads microscopic pits and lands pressed into a reflective polycarbonate disc. Pits scatter light; lands reflect it — encoding binary. DVD-ROM capacity: ~4.7 GB (single-layer). Transfer speeds: up to ~11 MB/s. Read-only (ROM). Writable variants (DVD±R, DVD±RW) exist. Now largely obsolete — replaced by USB distribution and cloud delivery.',
      },
    ],
  },
  {
    id: 'motherboard',
    title: 'The Motherboard',
    icon: '🔌',
    category: 'Core Components',
    summary: 'The main printed circuit board (PCB) that interconnects every component in the system via copper trace buses.',
    facts: [
      'Contains the chipset: silicon that manages data routing between CPU, RAM, PCIe lanes, USB, SATA and other interfaces.',
      'CPU socket: a ZIF (Zero Insertion Force) socket — hundreds of pins or pads. CPU generation and manufacturer lock the socket (e.g. Intel LGA1700, AMD AM5).',
      'RAM slots (DIMM slots): typically 2 or 4 slots. Population order matters for dual-channel mode.',
      'PCIe slots: for GPU (x16), NIC or sound card (x1 or x4).',
      'M.2 slots: for NVMe drives or Wi-Fi cards.',
      'ATX form factor is the most common (305×244mm); Micro-ATX and Mini-ITX are smaller.',
    ],
    hook: 'The motherboard is the city infrastructure — roads (buses), junctions (chipset), and plots (slots) that everything else builds on.',
    subsidiaryPoints: null,
  },
  {
    id: 'cmos-battery',
    title: 'CMOS Battery',
    icon: '🔋',
    category: 'Core Components',
    summary: 'A small coin cell battery that powers the CMOS chip when the PC is switched off.',
    facts: [
      'Type: CR2032 lithium coin cell (~3V). Lasts 5–10 years.',
      'Keeps the Real-Time Clock (RTC) ticking so the system clock is correct when you power on.',
      'Preserves BIOS/UEFI settings: boot order, hardware configuration, overclocking values.',
      'Removing or discharging it resets all BIOS settings to factory defaults — a useful troubleshooting step.',
    ],
    hook: "The CMOS battery is the computer's memory for its own identity — without it, it forgets what time it is and how to start up.",
    subsidiaryPoints: null,
  },
  {
    id: 'gpu',
    title: 'Graphics Processing Unit (GPU)',
    icon: '🎮',
    category: 'Processing',
    summary: 'A specialised processor designed for massively parallel computation — originally for graphics, now also for AI and scientific simulation.',
    facts: [
      'Contains thousands of smaller shader cores (e.g. NVIDIA RTX 4090 has 16,384 CUDA cores) vs. a CPU\'s 8–16 powerful cores.',
      'Dedicated VRAM (Video RAM — GDDR6/7) holds textures, frame buffers and geometry data.',
      'Connects to the motherboard via a PCIe x16 slot.',
      'Discrete GPU: a separate card with its own PCB, cooling and power connectors.',
      'Integrated GPU: built into the CPU die (e.g. Intel Iris Xe). Shares system RAM. Adequate for desktop use, not gaming.',
      'Used beyond graphics: machine learning training (CUDA/ROCm), video encoding, physics simulation.',
    ],
    hook: 'A CPU is a sports car — fast but one lane. A GPU is a motorway with thousands of lanes — slower individually, but extraordinary in parallel.',
    subsidiaryPoints: null,
  },
  {
    id: 'network-interface',
    title: 'Network Interface Devices',
    icon: '🌐',
    category: 'Connectivity',
    summary: 'Hardware that connects the computer to a network, either wired (Ethernet) or wireless (Wi-Fi).',
    facts: [],
    hook: 'Without a NIC, your computer is an island. The NIC is the harbour.',
    subsidiaryPoints: [
      {
        label: 'PCI / PCIe NIC (Network Interface Card)',
        icon: '🔌',
        detail: 'A card that slots into a PCIe (or legacy PCI) slot on the motherboard. Provides one or more Ethernet ports (RJ-45). Modern NICs: 1 Gbps (standard), 2.5 Gbps, or 10 Gbps. Most modern motherboards include an integrated Ethernet NIC on the PCB itself — a separate card is only needed for additional ports or higher speeds.',
      },
      {
        label: 'USB Network Adapter',
        icon: '🔌',
        detail: 'A dongle that plugs into a USB port. Can provide Ethernet or Wi-Fi. Maximum throughput is limited by USB bus speed (USB 3.0 = 5 Gbps theoretical, real-world ~300 MB/s). Useful for laptops, or when the built-in NIC has failed.',
      },
    ],
  },
  {
    id: 'cooling',
    title: 'Cooling Systems',
    icon: '❄️',
    category: 'Cooling',
    summary: 'Processors generate heat as a by-product of switching transistors billions of times per second. Without cooling, a CPU reaches thermal throttle or shutdown within seconds.',
    facts: [],
    hook: 'Think of TDP (Thermal Design Power) as how much heat the cooling must carry away. Air carries it slowly; liquid carries it fast.',
    subsidiaryPoints: [
      {
        label: 'Air Cooling',
        icon: '💨',
        detail: 'A metal heatsink (aluminium or copper fin array) sits on the CPU, held by a retention bracket. Thermal paste fills microscopic gaps between the CPU lid and heatsink base for better heat transfer. A fan blows air through the fins. Simple, silent at low loads, zero risk of leaks. Suitable for CPUs up to ~200W TDP. Large tower coolers (e.g. Noctua NH-D15) rival entry-level liquid cooling.',
      },
      {
        label: 'Liquid Cooling (AIO)',
        icon: '💧',
        detail: 'An All-In-One (AIO) sealed loop: a pump/waterblock unit sits on the CPU and circulates coolant through flexible tubing to a radiator (120mm, 240mm or 360mm) mounted inside the case. Case fans blow air through the radiator to dissipate heat. More effective than air for high TDP (250W+) or overclocked CPUs. Quieter under sustained load. Risk: pump failure or leak (rare in quality units). Custom open loops are also possible.',
      },
    ],
  },
  {
    id: 'sensors',
    title: 'Sensors',
    icon: '📡',
    category: 'Input / Output',
    summary: 'Sensors convert physical measurements from the real world into electrical signals a computer can read and act on.',
    facts: [
      'Temperature sensors: thermistors or digital ICs (e.g. on CPU, GPU, motherboard) — OS and firmware use readings to control fan speeds and trigger thermal throttling.',
      'Accelerometers: detect acceleration forces in X, Y, Z axes. Used in laptops to detect free-fall and park HDD read/write heads before impact.',
      'Ambient light sensors: adjust screen brightness automatically based on room lighting.',
      'In IoT devices: humidity (capacitive), CO₂ (NDIR optical), proximity (IR or ultrasonic), GPS (timing signals from satellites), pressure (piezoelectric).',
      'Output: typically an analogue voltage (read by ADC) or a digital signal via I²C, SPI or UART protocols.',
      'Sensors are the gateway between physical and digital — the foundation of IoT, robotics and embedded systems.',
    ],
    hook: 'A computer without sensors is blind. Every smart device — from a phone to a data centre — relies on sensors to understand its environment.',
    subsidiaryPoints: null,
  },
  {
    id: 'psu',
    title: 'Power Supply Unit (PSU)',
    icon: '⚡',
    category: 'Power',
    summary: 'The PSU converts mains AC electricity into the stable DC voltages all computer components require.',
    facts: [
      'UK mains supply: 230V AC. PC components need: +12V (CPU, GPU, fans, drives), +5V (USB ports, older drives, logic), +3.3V (RAM, chipset).',
      'Rated in Watts (e.g. 650W) — the maximum total power it can deliver across all rails.',
      '80+ efficiency ratings (Bronze, Gold, Platinum, Titanium): a Gold-rated PSU wastes ≤10% of input as heat at 50% load.',
      'Modular PSUs allow unused cable runs to be removed, improving airflow.',
      'ATX standard defines the 24-pin main connector and 8-pin CPU connector used on all ATX motherboards.',
      'Choosing an undersized PSU causes system instability under full load.',
    ],
    hook: 'The PSU is the power station for your PC — if it fails or undersupplies, everything downstream suffers.',
    subsidiaryPoints: null,
  },
];
