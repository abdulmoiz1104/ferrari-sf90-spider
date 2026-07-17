export interface ConfigOption {
  id: string;
  name: string;
  value: string;
  hex?: string;
  price?: string;
}

export interface Configuration {
  color: ConfigOption;
  wheels: ConfigOption;
  calipers: ConfigOption;
  interior: ConfigOption;
}

export interface SpecItem {
  id: string;
  label: string;
  value: string;
  description: string;
  glowSelector: string; // targets car visual part
}

export interface TechMetric {
  label: string;
  value: number;
  unit: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
