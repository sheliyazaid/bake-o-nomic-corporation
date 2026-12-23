/* ===== All editable content lives here ===== */

const SITE = {
  name: "Bake-O-Nomics",
  full: "Bake-O-Nomics Corporation",
  tagline: "Biscuit & bakery machinery, engineered for continuous production, consistent quality and low running cost.",
  address: "No. 1 M & N Industriasl Estate, Off Western Express Highway, Mira 401107.",
  email: "bakeonomic@gmail.com",
  phone: "+ 91 82910 20226",
  hours: "Mon – Sat: 9:00 AM – 6:00 PM",
  mapQuery: "India",
};

const NAV = [
  { label: "Home", href: "index.html" },
  { label: "About us", href: "about.html" },
  { label: "Machines", href: "machines.html", sub: true },
  { label: "Contact us", href: "contact.html" },
];

const CATEGORIES = [
  { id: "mixing", name: "Dough Mixing", icon: "mixer", text: "Mixers that build consistent dough for hard, semi-hard and soft biscuits." },
  { id: "moulding", name: "Moulding & Cutting", icon: "cutter", text: "Rotary moulders, cutters and depositors for precise shapes and weights." },
  { id: "baking", name: "Baking Ovens", icon: "oven", text: "Tunnel ovens with zone-wise control for even colour and texture." },
  { id: "cooling", name: "Cooling & Handling", icon: "conveyor", text: "Cooling conveyors and stackers that protect biscuits after the oven." },
  { id: "finishing", name: "Sandwiching & Finishing", icon: "cream", text: "Cream sandwiching and coating lines for premium biscuit ranges." },
  { id: "packing", name: "Packing Machines", icon: "pack", text: "Flow wrap and packing machines that keep up with your line speed." },
];

const MACHINES = [
  {
    slug: "boleto-rotary-moulder-bm-600", name: "Boleto Rotary Moulder BM-600", cat: "moulding", series: "Boleto Series", icon: "cutter",
    short: "Hard-dough rotary moulder for crisp, uniformly shaped biscuits.",
    desc: "The flagship of our Boleto Series. A heavy-duty rotary moulder with precision-engraved dies, delivering exact weight and shape at high speed. Quick die change and a servo-driven feed keep downtime low.",
    capacity: "Up to 1,200 kg/hr",
    features: ["Servo-driven roller feed for accurate weight", "Quick-change engraved die rollers", "Adjustable scrap return system", "Food-grade SS 304 contact parts"],
    specs: { "Capacity": "Up to 1,200 kg/hr", "Band width": "600 mm", "Power": "7.5 kW", "Material": "SS 304 contact parts", "Control": "PLC with HMI touch panel", "Dimensions (L×W×H)": "3200 × 1100 × 1600 mm" },
    apps: ["Marie", "Glucose", "Cream biscuits", "Crackers"],
  },
  {
    slug: "boleto-tunnel-oven-bo-40", name: "Boleto Gas Tunnel Oven BO-40", cat: "baking", series: "Boleto Series", icon: "oven",
    short: "Direct gas-fired tunnel oven with multi-zone temperature control.",
    desc: "A modular tunnel oven designed for uniform baking across the full belt width. Independent top and bottom heat control, efficient exhaust handling and low gas consumption make it ideal for continuous biscuit lines.",
    capacity: "Up to 1,000 kg/hr",
    features: ["Multi-zone temperature control", "Direct gas-fired burners with flame safety", "Insulated modules for low heat loss", "Adjustable damper and exhaust control"],
    specs: { "Capacity": "Up to 1,000 kg/hr", "Oven length": "40 m (modular)", "Belt width": "600 / 800 mm", "Fuel": "Natural gas / LPG", "Max temperature": "300 °C", "Control": "PLC with HMI touch panel" },
    apps: ["Hard biscuits", "Crackers", "Cookies", "Rusk"],
  },
  {
    slug: "horizontal-dough-mixer-hm-250", name: "Horizontal Dough Mixer HM-250", cat: "mixing", series: "", icon: "mixer",
    short: "Heavy-duty horizontal mixer for hard and semi-hard biscuit dough.",
    desc: "Twin-shaft sigma blades knead dough thoroughly in short cycles. A hydraulic tilting bowl discharges quickly, and a jacketed bowl option controls dough temperature.",
    capacity: "250 kg per batch",
    features: ["Twin sigma blades for fast kneading", "Hydraulic bowl tilting", "Optional temperature-controlled jacket", "Safety interlocked cover"],
    specs: { "Batch size": "250 kg", "Mixing time": "15 – 25 min", "Motor": "15 kW", "Material": "SS 304 bowl and blades", "Discharge": "Hydraulic tilt" },
    apps: ["Marie", "Glucose", "Crackers"],
  },
  {
    slug: "planetary-mixer-pm-100", name: "Planetary Mixer PM-100", cat: "mixing", series: "", icon: "mixer",
    short: "Versatile planetary mixer for soft dough, batters and creams.",
    desc: "Three-attachment planetary mixer with variable speed drive. Suited to cookie dough, cake batters and cream fillings in small to mid-size bakeries.",
    capacity: "100 L bowl",
    features: ["Variable speed drive", "Whisk, beater and hook attachments", "Removable SS 304 bowl", "Emergency stop and guard switch"],
    specs: { "Bowl capacity": "100 L", "Speed": "Variable, 30 – 180 rpm", "Motor": "5.5 kW", "Material": "SS 304" },
    apps: ["Cookies", "Cakes", "Cream filling"],
  },
  {
    slug: "wire-cut-cookie-machine-wc-400", name: "Wire-Cut Cookie Machine WC-400", cat: "moulding", series: "", icon: "cutter",
    short: "Wire-cut and depositing machine for soft, rich cookie dough.",
    desc: "Produces drop and wire-cut cookies with chips, nuts or fruit pieces. Interchangeable nozzles and a programmable cut length give wide product flexibility.",
    capacity: "Up to 400 kg/hr",
    features: ["Interchangeable nozzle plates", "Programmable cut length", "Gentle feed for inclusions", "Easy-clean hopper"],
    specs: { "Capacity": "Up to 400 kg/hr", "Band width": "400 mm", "Power": "5 kW", "Material": "SS 304 contact parts" },
    apps: ["Choco-chip cookies", "Butter cookies", "Fruit cookies"],
  },
  {
    slug: "rotary-cutter-rc-500", name: "Rotary Cutter RC-500", cat: "moulding", series: "", icon: "cutter",
    short: "Laminating and rotary cutting line for crackers and cream crackers.",
    desc: "A sheeting, laminating and cutting line with gauge rolls for accurate thickness. Gives crisp layers and clean cuts for crackers and savoury biscuits.",
    capacity: "Up to 800 kg/hr",
    features: ["Multi-stage gauge rolls", "Laminator with adjustable layers", "Quick-change cutting rollers", "Automatic scrap return"],
    specs: { "Capacity": "Up to 800 kg/hr", "Band width": "500 mm", "Power": "9 kW", "Control": "VFD with HMI" },
    apps: ["Cream crackers", "Salted crackers", "Marie"],
  },
  {
    slug: "electric-tunnel-oven-eo-30", name: "Electric Tunnel Oven EO-30", cat: "baking", series: "", icon: "oven",
    short: "Compact electric tunnel oven for small and mid-size production.",
    desc: "Clean, precise electric heating with independent zone control. A good fit where gas is unavailable or for bakeries starting their first continuous line.",
    capacity: "Up to 400 kg/hr",
    features: ["Independent top and bottom zones", "Digital temperature controllers", "Compact modular design", "Low maintenance heating elements"],
    specs: { "Capacity": "Up to 400 kg/hr", "Oven length": "30 m (modular)", "Belt width": "400 mm", "Power": "90 kW", "Max temperature": "280 °C" },
    apps: ["Cookies", "Hard biscuits", "Wafers"],
  },
  {
    slug: "cooling-conveyor-cc-60", name: "Cooling Conveyor CC-60", cat: "cooling", series: "", icon: "conveyor",
    short: "Long cooling conveyor with forced air and smooth biscuit transfer.",
    desc: "Brings biscuits down to packing temperature without checking or cracks. Adjustable speed matches your oven output and a stacker-ready discharge feeds packing.",
    capacity: "Matches oven output",
    features: ["Adjustable belt speed", "Optional forced-air cooling", "Food-grade belt", "Smooth transfer from oven"],
    specs: { "Length": "60 m (modular)", "Belt width": "600 mm", "Power": "3.7 kW", "Belt": "Food-grade PU / mesh" },
    apps: ["All baked biscuits"],
  },
  {
    slug: "cream-sandwiching-machine-cs-300", name: "Cream Sandwiching Machine CS-300", cat: "finishing", series: "", icon: "cream",
    short: "Automatic cream depositing and biscuit sandwiching machine.",
    desc: "Deposits an accurate cream weight and sandwiches biscuit pairs at high speed. Supports single, double and multi-lane output with easy changeover.",
    capacity: "Up to 300 biscuits/min",
    features: ["Accurate cream weight control", "Single and double lane options", "Automatic biscuit feeding", "Quick changeover"],
    specs: { "Output": "Up to 300 pcs/min", "Lanes": "2 / 3 / 4", "Power": "4 kW", "Material": "SS 304 contact parts" },
    apps: ["Cream biscuits", "Sandwich cookies"],
  },
  {
    slug: "flow-wrap-packing-machine-fw-250", name: "Flow Wrap Packing Machine FW-250", cat: "packing", series: "", icon: "pack",
    short: "High-speed horizontal flow wrapper for biscuit packs.",
    desc: "Servo-driven flow wrapper with date coding and film registration. Fits standalone use or directly behind your cooling conveyor and stacker.",
    capacity: "Up to 250 packs/min",
    features: ["Servo-driven sealing jaws", "Colour-mark film registration", "Inline date coder", "Touch-screen HMI"],
    specs: { "Speed": "Up to 250 packs/min", "Film width": "Up to 450 mm", "Power": "6 kW", "Control": "PLC with HMI" },
    apps: ["Biscuit rolls", "Cookies", "Wafers", "Bakery snacks"],
  },
  {
    slug: "biscuit-stacker-bs-120", name: "Biscuit Stacker BS-120", cat: "cooling", series: "", icon: "conveyor",
    short: "Automatic stacker that arranges biscuits for packing.",
    desc: "Collects biscuits off the cooling conveyor and builds neat stacks for the packing machine, reducing manual handling and breakage.",
    capacity: "Up to 120 stacks/min",
    features: ["Gentle biscuit handling", "Adjustable stack count", "Easy line integration", "Minimal breakage"],
    specs: { "Speed": "Up to 120 stacks/min", "Power": "1.5 kW", "Material": "SS 304 / anodised aluminium" },
    apps: ["Round biscuits", "Rectangular biscuits"],
  },
];

const WHY = [
  { icon: "doc", title: "Transparent", text: "Clear quotations, clear timelines and no hidden costs from enquiry to commissioning." },
  { icon: "stars", title: "Quality", text: "SS 304 contact parts, precision machining and full testing before every dispatch." },
  { icon: "medal", title: "Experienced", text: "Over two decades of building machinery for biscuit and bakery manufacturers." },
  { icon: "leaf", title: "Energy Efficient", text: "Insulated ovens and efficient drives that keep running cost per kilo low." },
  { icon: "lock", title: "Custom Engineering", text: "Machines sized and configured around your product, capacity and floor plan." },
  { icon: "support", title: "24/7 Support", text: "Spare parts, service visits and phone support whenever your line needs help." },
  { icon: "gear", title: "Turnkey Lines", text: "From mixing to packing, we plan and supply the complete biscuit plant." },
  { icon: "tools", title: "Easy Maintenance", text: "Quick-change parts and simple access to cut cleaning and changeover time." },
  { icon: "check", title: "Training Included", text: "Your operators are trained on site during installation and commissioning." },
];

const VALUES = [
  { icon: "stars", title: "Our Mission", text: "To give every bakery access to reliable, efficient machinery that makes consistent biscuits at a fair cost." },
  { icon: "medal", title: "Our Vision", text: "To be the most trusted biscuit machinery partner, known for quality build and honest service." },
  { icon: "check", title: "Our Values", text: "Honest work, precise engineering, and standing behind every machine we deliver." },
];

const PROCESS = [
  { title: "Consultation", text: "We study your product, capacity and plant space." },
  { title: "Design & Engineering", text: "Layout and machine design tailored to your line." },
  { title: "Fabrication & Testing", text: "Built in our workshop and run-tested before dispatch." },
  { title: "Installation", text: "On-site erection, commissioning and operator training." },
  { title: "After-sales Support", text: "Spare parts, service visits and upgrades." },
];

const COUNTERS = [
  { n: 1200, suffix: "+", label: "Machines Installed" },
  { n: 25, suffix: "+", label: "Years Experience" },
  { n: 18, suffix: "+", label: "Countries Served" },
];

const CLIENTS = ["GoldenCrust", "CrispCo", "BakeWell", "SweetBite", "Wheatfield", "Crunchy Co."];

const FAQS = [
  { q: "Do you supply complete biscuit plants?", a: "Yes. We plan and supply turnkey lines covering mixing, moulding, baking, cooling, sandwiching and packing." },
  { q: "Can machines be customised to my product?", a: "Yes. Capacity, band width, die design and controls can be configured to your product and floor plan." },
  { q: "Do you provide installation and training?", a: "Our engineers install and commission the line and train your operators on site." },
  { q: "What warranty do you offer?", a: "Every machine carries a manufacturer warranty, with spare parts and service support after that." },
  { q: "What is the typical delivery time?", a: "It depends on the machine and customisation. Share your requirement and we will confirm the schedule with the quote." },
];

/* Lucide icons (https://lucide.dev), inlined */
const ICONS = {
  gear: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',
  tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />',
  chat: '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />',
  doc: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />',
  stars: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" />',
  medal: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" /><circle cx="12" cy="8" r="6" />',
  leaf: '<path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" /><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" />',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',
  support: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" /><path d="M21 16v2a4 4 0 0 1-4 4h-5" />',
  check: '<circle cx="12" cy="12" r="10" /><path d="m16 9-5.5 5.5L8 12" />',
  mixer: '<path d="M2 12h20" /><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" /><path d="m4 8 16-4" /><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />',
  cutter: '<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />',
  oven: '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />',
  conveyor: '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" /><path d="m7 16.5-4.74-2.85" /><path d="m7 16.5 5-3" /><path d="M7 16.5v5.17" /><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" /><path d="m17 16.5-5-3" /><path d="m17 16.5 4.74-2.85" /><path d="M17 16.5v5.17" /><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" /><path d="M12 8 7.26 5.15" /><path d="m12 8 4.74-2.85" /><path d="M12 13.5V8" />',
  cream: '<path d="M11 17h.01" /><path d="M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2" /><path d="M12 12h.01" /><path d="M16 16h.01" /><path d="M16 3h.01" /><path d="M21 4h.01" /><path d="M21 8h.01" /><path d="M7 14h.01" /><path d="M9 8h.01" />',
  pack: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><polyline points="3.29 7 12 12 20.71 7" /><path d="m7.5 4.27 9 5.15" />',
  phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />',
  mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect x="2" y="4" width="20" height="16" rx="2" />',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',
  clock: '<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />',
  arrow: '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  menu: '<path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />',
  factory: '<path d="M12 16h.01" /><path d="M16 16h.01" /><path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" /><path d="M8 16h.01" />',
};
