import { ConfigOption, SpecItem } from "./types";

// High-fidelity generated image paths
export const IMAGES = {
  heroSide: "/src/assets/images/ferrari_hero_side_1784089460794.jpg",
  interior: "/src/assets/images/ferrari_interior_1784089484981.jpg",
  front34: "/src/assets/images/ferrari_front_1784089500138.jpg",
  rear: "/src/assets/images/ferrari_rear_1784089517033.jpg",
};

// Luxury Configurator Paint Colors
export const EXTERIOR_COLORS: ConfigOption[] = [
  { id: "nero", name: "Nero Stellato (Glossy)", value: "#0D0D0D", hex: "#0D0D0D" },
  { id: "nero-opaco", name: "Nero Opaco (Matte)", value: "#1C1C1C", hex: "#1C1C1C" },
  { id: "nero-carbonio", name: "Nero Carbonio (High-Gloss)", value: "#050505", hex: "#050505" },
];

// Custom Wheel Options
export const WHEEL_OPTIONS: ConfigOption[] = [
  { id: "carbon", name: "20\" Carbon Fiber Racing Wheels", value: "carbon", price: "Standard" },
  { id: "forged", name: "20\" Forged Diamond Polished", value: "forged", price: "+ $12,500" },
  { id: "classic", name: "20\" Classic Matt Grigio Corsa", value: "classic", price: "+ $8,200" },
];

// Luxury Caliper Options
export const CALIPER_OPTIONS: ConfigOption[] = [
  { id: "yellow", name: "Giallo Modena Yellow Calipers", value: "#FFD000", hex: "#FFD000" },
  { id: "red", name: "Rosso Corsa Racing Red Calipers", value: "#E51E25", hex: "#E51E25" },
  { id: "black", name: "Nero Daytona Shadow Calipers", value: "#101010", hex: "#101010" },
  { id: "silver", name: "Argento Metallic Calipers", value: "#C0C0C0", hex: "#C0C0C0" },
];

// Interior Leather Configurations
export const INTERIOR_OPTIONS: ConfigOption[] = [
  { id: "nero-black", name: "Nero Black Full Grain Leather with Yellow Stitching", value: "#151515", hex: "#151515" },
  { id: "rosso-red", name: "Rosso Red Alcantara with Carbon Accents", value: "#A81E23", hex: "#A81E23" },
  { id: "cuoio-tan", name: "Cuoio Heritage Tan Leather", value: "#8B5A2B", hex: "#8B5A2B" },
];

// Performance Interactive Highlights
export const PERFORMANCE_SPECS: SpecItem[] = [
  {
    id: "power",
    label: "Total Power",
    value: "986 HP",
    description: "The peak output of the plug-in hybrid powertrain, fusing the twin-turbo V8 engine with three electric motors.",
    glowSelector: "engine",
  },
  {
    id: "engine",
    label: "Hybrid V8 Engine",
    value: "3.9L Twin-Turbo",
    description: "A mid-rear-mounted twin-turbo dry-sump combustion masterpiece generating an incredible exhaust roar.",
    glowSelector: "engine",
  },
  {
    id: "acceleration",
    label: "Acceleration",
    value: "0–100 km/h: 2.5s",
    description: "Launches from absolute standstill to 100 km/h in an eye-watering 2.5 seconds with perfect launch control.",
    glowSelector: "wheels",
  },
  {
    id: "drive",
    label: "All-Wheel Drive",
    value: "e4WD System",
    description: "Dual front electric motors regulate electric traction vectoring, keeping handling telepathic at high speeds.",
    glowSelector: "wheels",
  },
  {
    id: "speed",
    label: "Maximum Speed",
    value: "340 km/h",
    description: "Aerodynamically tuned downforce and gearing enable an unrestricted top speed of 340 km/h (211 mph).",
    glowSelector: "aerodynamics",
  },
];

// Complete Spec Tables
export const TECHNICAL_SPEC_GROUPS = [
  {
    title: "Powertrain & Performance",
    specs: [
      { name: "Engine Type", value: "V8 - 90° - Twin-Turbo - Dry Sump" },
      { name: "Engine Displacement", value: "3990 cc" },
      { name: "Maximum Power (Combustion)", value: "780 HP @ 7500 rpm" },
      { name: "Maximum Power (Electric Motors)", value: "220 HP (162 kW) Combined" },
      { name: "Combined Hybrid Output", value: "986 HP (1000 cv)" },
      { name: "Hybrid System Battery", value: "7.9 kWh Lithium-Ion" },
      { name: "Electric Only Range", value: "25 km (eDrive Mode)" },
      { name: "Gearbox Type", value: "8-Speed Dual-Clutch F1 Transmission" },
    ],
  },
  {
    title: "Chassis & Aerodynamics",
    specs: [
      { name: "Chassis Construction", value: "Multi-material aluminum and carbon fiber spaceframe" },
      { name: "Active Aerodynamics", value: "Shut-off Gurney rear active spoiler" },
      { name: "Aerodynamic Downforce", value: "390 kg of downforce at 250 km/h" },
      { name: "Front Suspension", value: "Double wishbone with magnetorheological dampers" },
      { name: "Rear Suspension", value: "Multi-link with magnetorheological dampers" },
      { name: "Braking System", value: "Brembo Carbon-Ceramic (398mm front, 360mm rear)" },
    ],
  },
  {
    title: "Dimensions & Capacities",
    specs: [
      { name: "Dry Weight", value: "1670 kg (with optional lightweight content)" },
      { name: "Weight Distribution", value: "44% Front / 56% Rear" },
      { name: "Overall Length", value: "4710 mm" },
      { name: "Overall Width", value: "1972 mm" },
      { name: "Overall Height", value: "1193 mm" },
      { name: "Wheelbase", value: "2650 mm" },
      { name: "Fuel Tank Capacity", value: "68 Liters" },
    ],
  },
];

// Design Story Sections
export const DESIGN_HIGHLIGHTS = [
  {
    id: "aero",
    title: "Aerodynamics Redefined",
    description: "The rear section features an innovative active system, the shut-off Gurney, which regulates air flows over the upper body, reducing drag in high-speed straight-line runs while maximizing downforce during aggressive cornering.",
    image: IMAGES.rear,
  },
  {
    id: "body",
    title: "Sculpted for Air",
    description: "Every curve of the SF90 Spider serves a physical purpose. The front bumper channels heavy volumes of cold air directly to the radiators and brakes, while the low-slung cabin minimizes drag and guides air over the engine hood.",
    image: IMAGES.front34,
  },
  {
    id: "lights",
    title: "Sleek Matrix LED headlamps",
    description: "Sleek minimalist horizontal LED headlights give the car an intense, piercing gaze. These ultra-thin units maximize the visual width of the low profile and are surrounded by active brake-cooling ducts.",
    image: IMAGES.heroSide,
  },
];
