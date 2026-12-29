/* ==========================================================================
   IVAN A. MENDOZA — KINETIC INTERACTION ENGINE
   Live 5.2 GHz Phased Array / TinyML / PQC Canvas + Bento + Index + Cmd Palette
   ========================================================================== */

const PROJECTS = [
  {
    id: '01',
    slug: 'glacioguard-tinyml-glacier-monitoring',
    title: 'GlacioGuard — TinyML Glacier Monitoring',
    badge: 'TOP 2 WORLDWIDE · IEEE HARDWAIRE 2026',
    domain: 'EMBEDDED · TINYML · LORA 915 MHz',
    category: 'embedded',
    featured: true,
    img: 'assets/glacioguard.png',
    summary: 'Top 2 Worldwide finalist in the IEEE HardwAIre (Hardware, AI, Research & Training) Challenge 2026: autonomous Andean glacier thermal monitoring node running 4× 1D-CNN INT8 autoencoders (~1.3 KB Flash) on STM32L432KC paired with an STM32G431KB SX1276 LoRa concentrator.',
    specs: [
      { k: 'RECOGNITION', v: 'Top 2 Worldwide · IEEE HardwAIre (2026)' },
      { k: 'EDGE AI MODEL', v: '4× 1D-CNN INT8 (652 params)' },
      { k: 'RF LINK', v: 'LoRa 915 MHz · SF12 · +20 dBm' }
    ],
    tags: ['STM32L432KC', 'STM32G431KB', 'TFLite INT8', 'SX1276', 'ERA5-Land']
  },
  {
    id: '02',
    slug: 'polaris-isac-reconfigurable-antenna',
    title: 'POLARIS-ISAC — 5.2 GHz Reconfigurable Array',
    badge: '18TH IEEE AP-S SDC · KYOTO 2027',
    domain: 'RF · ANTENNAS · FULL-WAVE HFSS',
    category: 'rf',
    featured: true,
    img: 'assets/polaris.png',
    summary: 'Polarization- and beam-reconfigurable receiver antenna array for Integrated Sensing & Communications with 4-board KiCad RF/PRS/CTRL/LNA hardware, ANSYS HFSS automation, and STM32G431KB control.',
    specs: [
      { k: 'REALIZED GAIN', v: '+8.87 dBi (371k tets)' },
      { k: 'POLARIZATION', v: 'AR 0.39 dB · 33 dB CP Rej.' },
      { k: 'NULL STEERING', v: '−35.0 dB @ +23° Beam' }
    ],
    tags: ['ANSYS HFSS', 'KiCad 8/9 RF', 'RO4350B', 'Touchstone', 'STM32G4']
  },
  {
    id: '03',
    slug: 'pqc-wan-mikrotik-benchmark',
    title: 'Post-Quantum WAN & MikroTik CPE Benchmark',
    badge: '39,920 HANDSHAKES · SHA-256',
    domain: 'POST-QUANTUM CRYPTO · NETWORKING',
    category: 'network',
    featured: true,
    img: 'assets/pqc.png',
    summary: 'Reproducible Hyper-V / Debian 13 / MikroTik RouterOS 7 testbed evaluating NIST ML-KEM-768 and ML-DSA across TLS 1.3, OpenSSH 10, strongSwan 6.2 IPsec, WireGuard+PSK, and bidirectional MSS clamping.',
    specs: [
      { k: 'DATASET SCALE', v: '39,920 Real Handshakes' },
      { k: 'MSS RECOVERY', v: '0% → 100% Black-Hole Fix' },
      { k: 'WG+PSK SPEED', v: '849–920 Mbps on 1-vCPU CHR' }
    ],
    tags: ['OpenSSL 3.5', 'strongSwan 6.2', 'MikroTik CHR', 'ML-KEM-768', 'C / Python']
  },
  {
    id: '04',
    slug: 'pv-monitoring-iec61724-stm32',
    title: 'Industrial PV Monitoring Platform (IEC 61724-1)',
    badge: 'B.SC. CAPSTONE · CLASS B',
    domain: 'INDUSTRIAL IOT · FREERTOS · KICAD',
    category: 'embedded',
    featured: true,
    img: 'assets/pv-grafana.png',
    gallery: [
      { label: '01 · GRAFANA SCADA', src: 'assets/pv-grafana.png' },
      { label: '02 · KICAD 3D PCB v3.0', src: 'assets/pv-pcb.png' }
    ],
    summary: 'Full-stack high-altitude photovoltaic telemetry platform: STM32L432KC FreeRTOS + W5500 Modbus TCP + Huawei SUN2000 RS-485 + KiCad Carrier PCB v3.0 + 6-container Docker/Zabbix/Grafana stack.',
    specs: [
      { k: 'HARDWARE', v: 'KiCad PCB v3.0 · IP65 Box' },
      { k: 'PROTOCOLS', v: 'Modbus RTU/TCP · SNTP' },
      { k: 'SUPERVISION', v: 'Zabbix FCAPS + Grafana' }
    ],
    tags: ['STM32L4', 'FreeRTOS 11', 'W5500', 'KiCad PCB', 'Docker/Zabbix']
  },
  {
    id: '05',
    slug: 'robotics-computer-vision-esp32-labs',
    title: 'Robotics, Computer Vision & ESP32 Labs',
    badge: '4-DOF MEDIAPIPE ARM · ROVER',
    domain: 'ROBOTICS · OPENCV · ESP32 BT',
    category: 'embedded',
    featured: false,
    img: 'assets/robotics-arm.jpg',
    gallery: [
      { label: '01 · 4-DOF GESTURE ARM', src: 'assets/robotics-arm.jpg' },
      { label: '02 · SERVO WIRING', src: 'assets/robotics-arm-circuit.png' },
      { label: '03 · L298N ROVER', src: 'assets/robotics-rover.png' }
    ],
    summary: 'Real-time MediaPipe 3D hand-gesture 4-DOF robotic arm and L298N rover over ESP32 Bluetooth SPP, plus OpenCV shape detection, quadrature encoder odometry, and ultrasonic maze solver.',
    specs: [
      { k: 'MANIPULATOR', v: '4-DOF ESP32 + 5 s Failsafe' },
      { k: 'COMPUTER VISION', v: 'MediaPipe 21-pt + OpenCV' },
      { k: 'AUTONOMY', v: 'Encoders · Ultrasonic Maze' }
    ],
    tags: ['Python', 'OpenCV', 'MediaPipe', 'ESP32', 'Bluetooth SPP']
  },
  {
    id: '06',
    slug: 'smart-greenhouse-pid-esp32-csharp',
    title: 'Smart Greenhouse PID & Weather Telemetry',
    badge: 'ESP32 · FIREBASE · C# MVC',
    domain: 'IOT · INDUSTRIAL INFORMATICS',
    category: 'embedded',
    featured: false,
    img: null,
    codeSnippet: 'ESP32 (AHT20/BMP280/TEMT6000/MQ135) ──► Firebase RTDB ◄──► C# .NET MVC + SQL',
    summary: 'End-to-end IoT greenhouse & weather telemetry platform pairing ESP32 atmospheric/luminosity/gas sensor firmware and servo louver control with C# .NET WinForms MVC & SQL Server supervision.',
    specs: [
      { k: 'SENSORS', v: 'AHT20 · BMP280 · TEMT6000 · MQ135' },
      { k: 'CLOUD SYNC', v: 'Firebase RTDB · Setpoints' },
      { k: 'SUPERVISION', v: 'C# .NET MVC · SQL Server RBAC' }
    ],
    tags: ['ESP32', 'Firebase RTDB', 'C# .NET', 'SQL Server', 'MVC']
  },
  {
    id: '07',
    slug: 'noc-olt-fast-launcher',
    title: 'NOC OLT Fast Launcher (.NET GPON Engine)',
    badge: 'TELECOM NOC AUTOMATION',
    domain: 'GPON / OLT · C# .NET WINFORMS',
    category: 'network',
    featured: false,
    img: 'assets/noc-olt.png',
    summary: 'Zero-dependency Windows .NET dark-mode NOC dashboard and native RFC-854 Telnet/SSH engine for ZTE C300/TITAN & Softel OLTs with DPAPI encryption, anti-60 s keepalive, and CLI autocomplete.',
    specs: [
      { k: 'LOGIN SPEED', v: '0.4–3.0 s Automated' },
      { k: 'SECURITY', v: 'Windows DPAPI (Zero Plaintext)' },
      { k: 'FOOTPRINT', v: '~40 MB RAM · Zero NuGet' }
    ],
    tags: ['C# .NET', 'GPON OLT', 'ZTE / Softel', 'DPAPI', 'WinForms']
  },
  {
    id: '08',
    slug: 'geoalerta-bolivia-mining-monitor',
    title: 'GeoAlerta Bolivia — Mining & Alert Platform',
    badge: 'GOLD4GOOD HACKATHON 2026',
    domain: 'REMOTE SENSING · FULL-STACK GIS',
    category: 'web',
    featured: false,
    img: 'assets/geoalerta.webp',
    summary: 'National alluvial gold mining prioritization platform fusing Google Earth Engine Sentinel-1 SAR & Sentinel-2 optical layers with a React/Leaflet 2D/3D viewer and FastAPI/PostgreSQL backend.',
    specs: [
      { k: 'SENSORS', v: 'Sentinel-1 SAR + Sentinel-2' },
      { k: 'GRID SCALE', v: '5×5 km National Bolivia Grid' },
      { k: 'BACKEND', v: 'FastAPI · PostgreSQL · JWT' }
    ],
    tags: ['React/TS', 'FastAPI', 'Google Earth Engine', 'Leaflet 3D']
  },
  {
    id: '09',
    slug: 'raphi-nasa-air-quality-explorer',
    title: 'Raphi — NASA Air Quality Explorer',
    badge: 'NASA SPACE APPS · GALACTIC SOLVER',
    domain: 'ATMOSPHERIC GIS · REACT/TS',
    category: 'web',
    featured: false,
    img: 'assets/raphi.png',
    summary: 'Interactive hyperlocal air-quality conditions, Leaflet map, and atmospheric forecasting explorer referencing NASA TEMPO, OpenAQ, and NOAA Earth observation datasets.',
    specs: [
      { k: 'RECOGNITION', v: 'Galactic Problem Solver' },
      { k: 'DATA SOURCES', v: 'NASA TEMPO · OpenAQ · NOAA' },
      { k: 'FRONTEND', v: 'React 18 · TypeScript · Tailwind' }
    ],
    tags: ['React 18', 'TypeScript', 'Tailwind CSS', 'Leaflet']
  },
  {
    id: '10',
    slug: 'telecom-dsp-engineering-labs',
    title: 'Telecommunications, DSP & Control Labs',
    badge: '126 CURATED MODULES',
    domain: 'DSP · SDH · HUFFMAN · CONTROL',
    category: 'labs',
    featured: false,
    img: 'assets/huffman.png',
    gallery: [
      { label: '01 · HUFFMAN TREE UI', src: 'assets/huffman.png' },
      { label: '02 · IIR DSP & FFT', src: 'assets/dsp.png' }
    ],
    summary: 'Python, MATLAB/Octave, React, and PIC C engineering labs including an interactive Huffman Binary Tree Visualizer, PyQt SDH Multiplexer, IIR Butterworth/Chebyshev filters, HDB3, and PID control.',
    specs: [
      { k: 'INTERACTIVE UI', v: 'React Huffman + PyQt SDH' },
      { k: 'DSP & CONTROL', v: 'IIR · FFT · Root Locus · PID' },
      { k: 'EMBEDDED', v: 'PIC HDB3 8-bit Encoder (C)' }
    ],
    tags: ['Python', 'MATLAB', 'React', 'DSP', 'SDH / HDB3']
  },
  {
    id: '11',
    slug: 'ulog-logistics-management-ui',
    title: 'ULOG — Logistics & Dispatch Console',
    badge: 'REACT 19 · VITE 7',
    domain: 'FRONTEND ARCHITECTURE',
    category: 'web',
    featured: false,
    img: 'assets/ulog.png',
    summary: 'Modular React 19 + React Router 7 operations frontend for specialized dispatch order creation, carrier assignment, delivery tracking, and order closure.',
    specs: [
      { k: 'STACK', v: 'React 19 · Vite 7 (SWC)' },
      { k: 'WORKFLOWS', v: 'Auth · Orders · Dispatch' },
      { k: 'STYLING', v: 'Scoped CSS Modules + SVGs' }
    ],
    tags: ['React 19', 'Vite 7', 'React Router 7', 'CSS Modules']
  },
  {
    id: '12',
    slug: 'android-esp32-iot-mobile-labs',
    title: 'Android Studio & ESP32 IoT Mobile Suite',
    badge: 'JAVA ANDROID · ESP32 REST',
    domain: 'MOBILE IOT · SQLITE · FIREBASE',
    category: 'embedded',
    featured: false,
    img: null,
    codeSnippet: 'Android Java (5-Tab ViewPager) ◄──HTTP JSON:80──► ESP32 4-Relay + DHT11/MQ135',
    summary: 'Native Java Android greenhouse monitoring & 4-relay actuator client talking to an ESP32 HTTP REST server, plus SQLite CRUD, SharedPreferences, and internal storage labs.',
    specs: [
      { k: 'MOBILE UI', v: 'Java · 5-Tab ViewPager · Alerts' },
      { k: 'ESP32 API', v: 'REST :80 · 4 Relay Outputs' },
      { k: 'PERSISTENCE', v: 'SQLite · Firebase · SharedPrefs' }
    ],
    tags: ['Android Java', 'ESP32 REST', 'SQLite', 'Firebase']
  },
  {
    id: '13',
    slug: 'industrial-automation-plc-arduino-labs',
    title: 'Industrial Automation, PLC & Control Labs',
    badge: 'OMRON · CROUZET · PROTEUS',
    domain: 'PLC · GRAFCET · LADDER · HMI',
    category: 'embedded',
    featured: false,
    img: null,
    codeSnippet: 'Crouzet Millenium (.pm3) · Omron CX-Programmer (.cxp/.IPP) · Arduino + Proteus',
    summary: 'Industrial PLC programming in GRAFCET (Crouzet Millenium 3) and Ladder + HMI (Omron CX-One), interrupt/temperature controllers on Arduino/ESP32, and Proteus ISIS simulations.',
    specs: [
      { k: 'PLC SUITES', v: 'Omron CX-One · Millenium 3' },
      { k: 'HMI & LOGIC', v: 'Ladder · GRAFCET · .IPP HMI' },
      { k: 'SIMULATION', v: 'Arduino/ESP32 + Proteus ISIS' }
    ],
    tags: ['Omron PLC', 'Crouzet GRAFCET', 'Ladder Logic', 'Proteus']
  },
  {
    id: '14',
    slug: 'esp32-aws-iot-telemetry-dashboard',
    title: 'ESP32 AWS IoT Core Telemetry Dashboard',
    badge: 'MQTT mTLS :8883',
    domain: 'IOT · AWS CLOUD · WEBSOCKETS',
    category: 'embedded',
    featured: false,
    img: 'assets/esp32-aws.png',
    summary: 'End-to-end environmental telemetry prototype streaming X.509 mutual-TLS MQTT payloads from an ESP32 to AWS IoT Core and an auto-reconnecting React WebSocket dashboard.',
    specs: [
      { k: 'SECURITY', v: 'X.509 mTLS (Port 8883)' },
      { k: 'SENSORS', v: 'DHT11 · BMP280 · Soil · UV' },
      { k: 'STREAMING', v: 'API Gateway WebSockets' }
    ],
    tags: ['ESP32', 'AWS IoT Core', 'MQTT mTLS', 'React']
  },
  {
    id: '15',
    slug: 'stm32-bluepill-hal-starter',
    title: 'STM32 Blue Pill CubeHAL Starter Labs',
    badge: 'ARM CORTEX-M3 · SWD',
    domain: 'EMBEDDED C · STM32F103',
    category: 'embedded',
    featured: false,
    img: 'assets/stm32-bluepill.png',
    summary: 'Four progressive STM32F103C8T6 + ST-Link V2 bare-metal/STM32CubeHAL laboratories with pinout schematics and VS Code CMake / STM32CubeIDE setup guides.',
    specs: [
      { k: 'TARGET MCU', v: 'STM32F103C8T6 @ 72 MHz' },
      { k: 'PERIPHERALS', v: 'GPIO · USART1 · ADC1 · TIM2' },
      { k: 'DEBUGGER', v: 'ST-Link V2 (SWD)' }
    ],
    tags: ['STM32F103', 'STM32CubeHAL', 'Embedded C', 'CMake']
  },
  {
    id: '16',
    slug: 'fullstack-web-django-php-labs',
    title: 'Full-Stack Web Labs (Django REST + PHP)',
    badge: 'DJANGO · REACT · PHP/MYSQL',
    domain: 'FULL-STACK WEB · REST API',
    category: 'web',
    featured: false,
    img: null,
    codeSnippet: 'React/Vite SPA ◄──Axios REST──► Django DRF | PHP PDO + MySQL | HTML5/SCSS',
    summary: 'Decoupled Django REST Framework + React/Vite Tasks CRUD application, PHP PDO + MySQL modal/reporting portals, Firebase RTDB demo, and HTML5/SCSS/LESS frontend showcase.',
    specs: [
      { k: 'PYTHON STACK', v: 'Django REST + React/Vite' },
      { k: 'PHP STACK', v: 'PHP PDO · MySQL · Firebase' },
      { k: 'FRONTEND', v: 'HTML5 · SCSS · LESS · JS' }
    ],
    tags: ['Django REST', 'React/Vite', 'PHP PDO', 'MySQL', 'SCSS']
  },
  {
    id: '17',
    slug: 'enterprise-csharp-sqlserver-systems',
    title: 'Enterprise .NET MVC & SQL Server Systems',
    badge: 'T-SQL · .NET MVC · TKINTER',
    domain: 'DATABASES · DESKTOP SYSTEMS',
    category: 'labs',
    featured: false,
    img: null,
    codeSnippet: 'WinForms MVC (VISTA/CTRL/MODELO) ◄──► SQL Server Stored Procs & UDFs | Tkinter',
    summary: 'Three-layer .NET MVC desktop information systems (login, CRUD, reporting), Academic Management SQL schema, advanced T-SQL stored procedures & UDFs, and Python Tkinter SQLite catalog.',
    specs: [
      { k: 'DATABASE', v: 'SQL Server Stored Procs & UDFs' },
      { k: 'ARCHITECTURE', v: '3-Layer .NET MVC + Reports' },
      { k: 'PYTHON GUI', v: 'Tkinter + SQLite DAO Catalog' }
    ],
    tags: ['SQL Server', 'T-SQL', '.NET MVC', 'VB.NET', 'Tkinter']
  },
  {
    id: '18',
    slug: 'cisco-packet-tracer-network-labs',
    title: 'Cisco Packet Tracer Network Topologies',
    badge: '7 .PKT TOPOLOGIES · CCNA',
    domain: 'SWITCHING · VLAN/VTP · DHCP',
    category: 'network',
    featured: false,
    img: null,
    codeSnippet: 'LAN Topologies · Coaxial · Multi-Host ICMP · DHCP · IoT · IEEE 802.1Q VLAN/VTP',
    summary: 'Seven Cisco Packet Tracer (.pkt) topologies spanning LAN foundations, hybrid coaxial links, IPv4 routing/ICMP, centralized DHCP pools, smart IoT automation, and VLAN/VTP switching.',
    specs: [
      { k: 'SWITCHING', v: 'IEEE 802.1Q VLANs & VTP' },
      { k: 'SERVICES', v: 'DHCP Pools · Smart IoT Net' },
      { k: 'FORMAT', v: '7 Ready-to-Open .pkt Labs' }
    ],
    tags: ['Cisco Packet Tracer', 'VLAN / VTP', 'DHCP', 'IPv4 Routing']
  },
  {
    id: '19',
    slug: 'digital-logic-fpga-hdl-labs',
    title: 'Digital Logic & FPGA HDL Laboratories',
    badge: '187 RTL SOURCES',
    domain: 'VHDL · VERILOG · QUARTUS',
    category: 'labs',
    featured: false,
    img: null,
    codeSnippet: 'Comb Logic -> Hamming -> 4-Bit ALU -> Flip-Flops -> FSM 101 -> LCD Ctrl',
    summary: 'Standalone VHDL & Verilog RTL modules covering combinational circuits, Hamming error coding, 4-bit ALUs, synchronous counters, RAM/EEPROM blocks, FSM detectors, and HD44780 LCD control.',
    specs: [
      { k: 'LANGUAGES', v: 'VHDL + Verilog RTL' },
      { k: 'BLOCKS', v: 'ALU · Hamming · RAM · FSM' },
      { k: 'TOOLCHAIN', v: 'Quartus · GHDL · iVerilog' }
    ],
    tags: ['VHDL', 'Verilog', 'FPGA', 'ALU', 'FSM']
  },
  {
    id: '20',
    slug: 'computer-systems-x86-assembly-labs',
    title: 'Computer Systems & x86 MASM Assembly',
    badge: '122 LOW-LEVEL MODULES',
    domain: 'X86 ASM · 8087 FPU · C',
    category: 'labs',
    featured: false,
    img: null,
    codeSnippet: 'INT 21h/10h · VGA Mode 13h Bresenham · 8087 FPU · 8253 PIT · ncurses/SDL2',
    summary: '16-bit x86 MASM/DOSBox assembly, Intel 8087 floating-point coprocessor, VGA Mode 13h Bresenham rasterization, 8253 hardware timers, PIC assembly, and C (ncurses, SDL2) labs.',
    specs: [
      { k: 'ARCHITECTURE', v: '16-bit x86 + Intel 8087 FPU' },
      { k: 'GRAPHICS', v: 'VGA 0xA000 + SDL2 + ncurses' },
      { k: 'TIMERS', v: 'Intel 8253 PIT + PIC ASM' }
    ],
    tags: ['x86 MASM', '8087 FPU', 'C', 'ncurses', 'SDL2']
  },
  {
    id: '21',
    slug: 'algorithms-numerical-methods-labs',
    title: 'Algorithms, Data Structures & Numerical Labs',
    badge: '190+ SOURCE FILES',
    domain: 'C++ · JAVA · PYTHON · MATLAB',
    category: 'labs',
    featured: false,
    img: 'assets/numerical.png',
    summary: 'Algorithms, Java/C++ data structures (stacks, circular queues, doubly circular linked lists, trees), OOP, numerical analysis (LU, Gauss-Seidel, Bisection, Quadrature), and KiCad PCB.',
    specs: [
      { k: 'SOLVERS', v: 'LU · Gauss-Seidel · Bisection' },
      { k: 'STRUCTURES', v: 'Pointers · Queues · Trees' },
      { k: 'LANGUAGES', v: 'C++ · Java · Python · MATLAB' }
    ],
    tags: ['C++', 'Java', 'Python', 'MATLAB', 'Numerical Methods']
  }
];

/* ==================== 1. HARDWARE SIGNAL-LOCK PRELOADER ==================== */
(function runPreloader() {
  const pre = document.getElementById('preloader');
  const fill = document.getElementById('preFill');
  const pct = document.getElementById('prePct');
  const status = document.getElementById('preStatus');
  if (!pre || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('loaded');
    if (pre) pre.remove();
    return;
  }
  const steps = [
    [28, 'CALIBRATING 5.20 GHz ARRAY...'],
    [64, 'LOADING 39,920 PQC CHECKSUMS...'],
    [100, 'SIGNAL LOCKED // READY']
  ];
  let idx = 0;
  const tick = () => {
    const [val, msg] = steps[idx++];
    fill.style.width = val + '%';
    pct.textContent = String(val).padStart(2, '0') + '%';
    status.textContent = msg;
    if (idx < steps.length) {
      setTimeout(tick, 180);
    } else {
      setTimeout(() => {
        pre.classList.add('done');
        document.body.classList.add('loaded');
        setTimeout(() => pre.remove(), 700);
      }, 220);
    }
  };
  setTimeout(tick, 80);
})();

/* ==================== 2. INTERACTIVE LIVE RF / TINYML / PQC CANVAS ==================== */
(function initLiveCanvas() {
  const canvas = document.getElementById('rfCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let targetAngle = 23 * (Math.PI / 180);
  let currentAngle = targetAngle;
  let simMode = 'beam'; // 'beam' | 'tinyml' | 'pqc'
  let t = 0;

  const angleEl = document.getElementById('beamAngle');
  const modeLabelEl = document.getElementById('simModeLabel');
  const metricLabelEl = document.getElementById('simMetricLabel');

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    targetAngle = Math.max(-0.85, Math.min(0.85, nx * 0.78));
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      simMode = btn.dataset.mode;
      if (simMode === 'beam') {
        modeLabelEl.textContent = 'POLARIS-ISAC';
        metricLabelEl.textContent = 'AR 0.39 dB';
      } else if (simMode === 'tinyml') {
        modeLabelEl.textContent = 'GLACIOGUARD';
        metricLabelEl.textContent = 'INT8 1.3 KB';
      } else {
        modeLabelEl.textContent = 'ML-KEM-768';
        metricLabelEl.textContent = 'MSS 100% FIX';
      }
    });
  });

  const getColors = () => {
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      grid: light ? 'rgba(17,17,19,0.08)' : 'rgba(244,244,240,0.08)',
      accent: light ? '#e63900' : '#ff4d1a',
      accentSoft: light ? 'rgba(230,57,0,0.14)' : 'rgba(255,77,26,0.16)',
      volt: light ? '#15803d' : '#c8ff00',
      voltSoft: light ? 'rgba(21,128,61,0.16)' : 'rgba(200,255,0,0.14)'
    };
  };

  function draw() {
    t += 0.022;
    currentAngle += (targetAngle - currentAngle) * 0.08;
    const deg = (currentAngle * 180 / Math.PI).toFixed(1);
    if (angleEl) angleEl.textContent = (deg >= 0 ? '+' : '') + deg + '°';

    ctx.clearRect(0, 0, w, h);
    const C = getColors();

    // Polar origin positioned at right side of hero for strong composition
    const cx = w > 900 ? w * 0.78 : w * 0.52;
    const cy = h * 0.42;
    const maxR = Math.min(w * 0.30, h * 0.38, 290);

    // Concentric dB polar rings
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, (maxR / 4) * i, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Polar crosshairs every 30 deg
    for (let a = 0; a < 12; a++) {
      const rad = (a * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(rad) * maxR, cy + Math.sin(rad) * maxR);
      ctx.stroke();
    }

    if (simMode === 'beam') {
      // Physically accurate 4-element ULA broadside-steered Array Factor AF(phi) * Patch Element Factor
      // phi = 0 is zenith (-y); positive phi steers clockwise right matching the dashed steering vector!
      const N = 4;
      const kd = Math.PI; // d = lambda/2
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const phi = ((i - 180) * Math.PI) / 180;
        const psi = kd * (Math.sin(phi) - Math.sin(currentAngle));
        const af = Math.abs(Math.sin(psi / 2)) < 1e-4 ? 1 : Math.abs(Math.sin((N * psi) / 2) / (N * Math.sin(psi / 2)));
        const elem = Math.cos(phi) > 0 ? (0.18 + 0.82 * Math.pow(Math.cos(phi), 0.55)) : 0.14;
        const gain = af * elem;
        const r = (0.08 + 0.92 * Math.pow(gain, 0.9)) * maxR * (0.97 + 0.03 * Math.sin(t * 2.2));
        const px = cx + Math.sin(phi) * r;
        const py = cy - Math.cos(phi) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = C.accentSoft;
      ctx.fill();
      ctx.strokeStyle = C.accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Steering vector aligned identically to main beam peak at phi = currentAngle
      const sx = cx + Math.sin(currentAngle) * (maxR * 1.08);
      const sy = cy - Math.cos(currentAngle) * (maxR * 1.08);
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.moveTo(cx, cy);
      ctx.lineTo(sx, sy);
      ctx.strokeStyle = C.volt;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = C.volt;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // 4-element patch array baseline indicator at polar origin
      const elSpan = Math.min(48, maxR * 0.22);
      for (let e = -1.5; e <= 1.5; e += 1) {
        const ex = cx + e * (elSpan / 1.5);
        ctx.fillStyle = C.accent;
        ctx.fillRect(ex - 4, cy - 2, 8, 4);
      }
    } else if (simMode === 'tinyml') {
      // Expanding LoRa 915 MHz propagation rings + live autoencoder thermal reconstruction wave
      for (let k = 0; k < 4; k++) {
        const prog = ((t * 0.35 + k * 0.25) % 1);
        ctx.beginPath();
        ctx.arc(cx, cy, prog * maxR, 0, Math.PI * 2);
        ctx.strokeStyle = C.volt;
        ctx.globalAlpha = (1 - prog) * 0.55;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // Thermal shock pulse wave
      ctx.beginPath();
      for (let x = 0; x < w; x += 6) {
        const u = x / w;
        const shock = Math.exp(-Math.pow((u - (0.5 + currentAngle * 0.4)) * 12, 2)) * 55;
        const y = cy + Math.sin(u * 18 + t * 2.5) * 24 - shock;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = C.accent;
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      // Post-Quantum ML-KEM-768 lattice & packet burst ring
      const pts = 24;
      for (let i = 0; i < pts; i++) {
        const a = (i / pts) * Math.PI * 2 + t * 0.25 + currentAngle;
        const r1 = maxR * (0.55 + 0.3 * Math.sin(i * 1.7 + t * 2));
        const x1 = cx + Math.cos(a) * r1;
        const y1 = cy + Math.sin(a) * r1;
        ctx.fillStyle = i % 3 === 0 ? C.volt : C.accent;
        ctx.fillRect(x1 - 2.5, y1 - 2.5, 5, 5);
        const a2 = ((i + 5) / pts) * Math.PI * 2 + t * 0.25 + currentAngle;
        const r2 = maxR * (0.55 + 0.3 * Math.sin((i + 5) * 1.7 + t * 2));
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(cx + Math.cos(a2) * r2, cy + Math.sin(a2) * r2);
        ctx.strokeStyle = C.accentSoft;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Subtle real-time carrier waveform along bottom edge of hero
    ctx.beginPath();
    const baseY = h - 78;
    for (let x = 0; x <= w; x += 8) {
      const env = Math.sin((x / w) * Math.PI);
      const y = baseY + Math.sin(x * 0.025 + t * 3 + currentAngle * 4) * 14 * env + Math.sin(x * 0.07 - t * 2) * 5 * env;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = C.voltSoft;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

/* ==================== 3. RENDER BENTO GRID & SWISS INDEX ==================== */
const bentoGrid = document.getElementById('bentoGrid');
const swissIndex = document.getElementById('swissIndex');
const cursorPreview = document.getElementById('cursorPreview');
const cursorPreviewImg = document.getElementById('cursorPreviewImg');
let activeFilter = 'all';

function renderProjects() {
  const list = PROJECTS.filter((p) => activeFilter === 'all' || p.category === activeFilter);

  bentoGrid.innerHTML = list.map((p, idx) => {
    const mediaHtml = p.img
      ? `<div class="bento-media">
           <img src="${p.img}" alt="${p.title}" loading="lazy" />
           <span class="bento-tag">${p.badge}</span>
           <span class="bento-num">${p.id}</span>
         </div>`
      : `<div class="bento-noimg">
           <span class="bento-tag">${p.badge}</span>
           <span class="bento-num">${p.id}</span>
           <span class="bento-noimg-label">SIGNAL PATH // ARCHITECTURE</span>
           <code>${p.codeSnippet}</code>
         </div>`;

    return `
      <article class="bento-card ${p.featured && activeFilter === 'all' ? 'featured' : ''}" data-slug="${p.slug}" style="--stagger:${idx}">
        ${mediaHtml}
        <div class="bento-body">
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="bento-chips">${p.tags.map((tg) => `<span>${tg}</span>`).join('')}</div>
          <div class="bento-footer">
            <span class="inspect-hint">[ INSPECT SPECS ]</span>
            <a class="repo-ext" href="https://github.com/alejandrodock/${p.slug}" target="_blank" rel="noopener" onclick="event.stopPropagation()">GITHUB ↗</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  swissIndex.innerHTML = list.map((p, idx) => `
    <div class="idx-row" data-slug="${p.slug}" data-img="${p.img || ''}" style="--stagger:${idx}">
      <span class="idx-num">${p.id}</span>
      <span class="idx-title">${p.title}</span>
      <span class="idx-badge">${p.badge}</span>
      <span class="idx-stack">${p.tags.slice(0, 3).join(' · ')}</span>
      <span class="idx-action">INSPECT ↗</span>
    </div>
  `).join('');

  // Wire 3D tilt + spotlight glow + modal open on bento cards
  bentoGrid.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      const rx = ((y / r.height) - 0.5) * -5;
      const ry = ((x / r.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
    card.addEventListener('click', () => openProjectModal(card.dataset.slug));
  });

  // Wire Swiss index hover floating image preview + modal
  swissIndex.querySelectorAll('.idx-row').forEach((row) => {
    row.addEventListener('mouseenter', () => {
      if (row.dataset.img) {
        cursorPreviewImg.src = row.dataset.img;
        cursorPreview.classList.add('visible');
      }
    });
    row.addEventListener('mouseleave', () => {
      cursorPreview.classList.remove('visible');
    });
    row.addEventListener('click', () => {
      cursorPreview.classList.remove('visible');
      openProjectModal(row.dataset.slug);
    });
  });
}

renderProjects();

// Domain filter buttons
document.querySelectorAll('.f-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.f-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderProjects();
  });
});

function setWorkView(v) {
  document.querySelectorAll('.v-btn').forEach((b) => b.classList.toggle('active', b.dataset.view === v));
  bentoGrid.classList.toggle('hidden', v !== 'bento');
  swissIndex.classList.toggle('hidden', v !== 'index');
}

// Bento vs Swiss Index toggle
document.querySelectorAll('.v-btn').forEach((btn) => {
  btn.addEventListener('click', () => setWorkView(btn.dataset.view));
});

// Nav jump links that also toggle Bento vs Index view
document.querySelectorAll('[data-view-jump]').forEach((a) => {
  a.addEventListener('click', () => setWorkView(a.dataset.viewJump));
});

/* ==================== 4. QUICK-INSPECT MODAL ==================== */
const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('modalImg');
const modalMediaWrap = document.getElementById('modalMediaWrap');
const modalGallery = document.getElementById('modalGallery');

function openProjectModal(slug) {
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return;
  document.getElementById('modalBadge').textContent = p.badge;
  document.getElementById('modalDomain').textContent = p.domain;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalDesc').textContent = p.summary;
  document.getElementById('modalSpecs').innerHTML = p.specs.map((s) =>
    `<div class="spec-pill"><small>${s.k}</small><strong>${s.v}</strong></div>`
  ).join('');
  document.getElementById('modalTags').innerHTML = p.tags.map((tg) => `<span>${tg}</span>`).join('');
  document.getElementById('modalRepoUrl').href = `https://github.com/alejandrodock/${p.slug}`;
  modalGallery.innerHTML = '';
  if (p.img) {
    modalImg.src = p.img;
    modalImg.alt = p.title;
    modalMediaWrap.classList.remove('hidden');
    if (p.gallery && p.gallery.length > 1) {
      modalGallery.innerHTML = p.gallery.map((g, i) =>
        `<button class="gal-btn ${i === 0 ? 'active' : ''}" data-src="${g.src}">${g.label}</button>`
      ).join('');
      modalGallery.querySelectorAll('.gal-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          modalGallery.querySelectorAll('.gal-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          modalImg.src = btn.dataset.src;
        });
      });
    }
  } else {
    modalMediaWrap.classList.add('hidden');
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeProjectModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}
document.getElementById('modalClose').addEventListener('click', closeProjectModal);
document.getElementById('modalCloseBtn').addEventListener('click', closeProjectModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeProjectModal(); });

/* ==================== 5. CTRL+K COMMAND PALETTE ==================== */
const cmdModal = document.getElementById('cmdModal');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');

const CMD_ACTIONS = [
  { label: 'Toggle Theme (Dark Lab / Swiss Paper)', meta: 'ACTION', run: () => toggleTheme() },
  { label: 'Copy Email: iamendoza@ieee.org', meta: 'CONTACT', run: () => copyEmail() },
  { label: 'Open GitHub Profile (alejandrodock)', meta: 'EXTERNAL', run: () => window.open('https://github.com/alejandrodock', '_blank') },
  { label: 'Jump to Experience & IEEE Track', meta: 'SECTION', run: () => { location.hash = '#experience'; } },
  { label: 'Jump to Technical Stack & Honors', meta: 'SECTION', run: () => { location.hash = '#stack'; } },
  ...PROJECTS.map((p) => ({
    label: `${p.id} · ${p.title}`,
    meta: p.tags.slice(0, 2).join(' / '),
    search: `${p.title} ${p.domain} ${p.tags.join(' ')} ${p.slug}`,
    run: () => openProjectModal(p.slug)
  }))
];

let cmdFiltered = [];
let cmdSelIdx = 0;

function renderCmd(q = '') {
  const term = q.trim().toLowerCase();
  cmdFiltered = CMD_ACTIONS.filter((a) => !term || (a.label + ' ' + (a.search || '') + ' ' + a.meta).toLowerCase().includes(term)).slice(0, 10);
  cmdSelIdx = 0;
  cmdList.innerHTML = cmdFiltered.map((a, i) =>
    `<button class="cmd-item ${i === 0 ? 'selected' : ''}" data-idx="${i}"><span>${a.label}</span><small>${a.meta}</small></button>`
  ).join('') || `<div class="cmd-item"><span>No matching repositories or commands</span></div>`;

  cmdList.querySelectorAll('.cmd-item[data-idx]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cmdSelIdx = Number(el.dataset.idx);
      syncCmdHighlight();
    });
    el.addEventListener('click', () => {
      const item = cmdFiltered[Number(el.dataset.idx)];
      closeCmd();
      if (item) item.run();
    });
  });
}

function syncCmdHighlight() {
  cmdList.querySelectorAll('.cmd-item[data-idx]').forEach((el, i) => {
    el.classList.toggle('selected', i === cmdSelIdx);
  });
}

function openCmd() {
  cmdModal.classList.add('open');
  cmdModal.setAttribute('aria-hidden', 'false');
  cmdInput.value = '';
  renderCmd('');
  setTimeout(() => cmdInput.focus(), 40);
}
function closeCmd() {
  cmdModal.classList.remove('open');
  cmdModal.setAttribute('aria-hidden', 'true');
}
document.getElementById('cmdBtn').addEventListener('click', openCmd);
cmdInput.addEventListener('input', () => renderCmd(cmdInput.value));
cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmd(); });

window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    cmdModal.classList.contains('open') ? closeCmd() : openCmd();
  } else if (e.key === 'Escape') {
    closeProjectModal();
    closeCmd();
  } else if (cmdModal.classList.contains('open') && cmdFiltered.length > 0) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdSelIdx = (cmdSelIdx + 1) % cmdFiltered.length;
      syncCmdHighlight();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdSelIdx = (cmdSelIdx - 1 + cmdFiltered.length) % cmdFiltered.length;
      syncCmdHighlight();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = cmdFiltered[cmdSelIdx];
      closeCmd();
      if (item) item.run();
    }
  }
});

/* ==================== 6. THEME SWITCHER & CLIPBOARD ==================== */
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  document.getElementById('themeLabel').textContent = next === 'dark' ? 'LAB' : 'PAPER';
}
document.getElementById('themeToggle').addEventListener('click', toggleTheme);

function copyEmail(labelEl) {
  navigator.clipboard?.writeText('iamendoza@ieee.org').catch(() => {});
  if (labelEl) {
    const orig = labelEl.textContent;
    labelEl.textContent = 'COPIED TO CLIPBOARD ✓';
    setTimeout(() => { labelEl.textContent = orig; }, 1800);
  }
}
document.getElementById('copyEmailHero').addEventListener('click', () => copyEmail(document.getElementById('copyEmailHeroText')));
document.getElementById('copyEmailFooter').addEventListener('click', () => copyEmail(document.getElementById('copyEmailFooterText')));

/* ==================== 7. MAGNETIC CURSOR, SCRAMBLE & SCROLL HUD ==================== */
const ring = document.getElementById('cursorRing');
const dot = document.getElementById('cursorDot');
let mx = -100, my = -100, rx = -100, ry = -100;

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.opacity = '1';
    ring.style.opacity = '1';
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
    cursorPreview.style.left = mx + 'px';
    cursorPreview.style.top = my + 'px';
  });
  (function loopCursor() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(loopCursor);
  })();

  document.querySelectorAll('[data-magnetic], a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('expanded'));
    el.addEventListener('mouseleave', () => ring.classList.remove('expanded'));
  });

  // Subtle magnetic pull on hero / HUD CTA buttons
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

// Signal-decode scramble effect on KPI numbers
const CHARS = '0123456789ABCDEFGH+-/.%';
function scrambleText(el) {
  const finalStr = el.dataset.scramble;
  if (!finalStr || el.dataset.done) return;
  el.dataset.done = '1';
  let frame = 0;
  const total = 18;
  const iv = setInterval(() => {
    frame++;
    el.textContent = finalStr.split('').map((ch, i) => {
      if (ch === ' ') return ' ';
      if (i < (frame / total) * finalStr.length) return ch;
      return CHARS[Math.floor(Math.random() * CHARS.length)];
    }).join('');
    if (frame >= total) { el.textContent = finalStr; clearInterval(iv); }
  }, 28);
}

// Intersection Observer for reveals + KPI scramble
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add('in-view');
      en.target.querySelectorAll('[data-scramble]').forEach(scrambleText);
      revealObs.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal-up').forEach((el) => revealObs.observe(el));

// Scroll progress bar & active HUD section readout
const scrollProg = document.getElementById('scrollProgress');
const sectionReadout = document.getElementById('sectionReadout');
const sections = document.querySelectorAll('[data-section]');
const navLinks = document.querySelectorAll('.hud-links a[data-nav]');
window.addEventListener('scroll', () => {
  const maxS = document.documentElement.scrollHeight - window.innerHeight;
  const p = maxS > 0 ? (window.scrollY / maxS) * 100 : 0;
  scrollProg.style.width = p + '%';

  let current = '01 · SIGNAL HERO';
  let activeId = '';
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 220) {
      current = s.dataset.section;
      activeId = s.id || '';
    }
  });
  sectionReadout.textContent = current;
  navLinks.forEach((a) => {
    const navKey = a.dataset.nav;
    const isIndexActive = !swissIndex.classList.contains('hidden');
    const match = (activeId === 'work' && ((navKey === 'work' && !isIndexActive) || (navKey === 'index' && isIndexActive)))
      || (activeId && navKey === activeId && activeId !== 'work');
    a.classList.toggle('active', Boolean(match));
  });
}, { passive: true });
