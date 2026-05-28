import { pick, zeroPad } from "./rng.js";

const PART_NUMBER_TEMPLATES = {
  "Capacitor": {
    prefixes:   ["GRM", "C0", "GCM", "LLL"],
    build: (rng, template) => {
      const codes    = ["188", "316", "155"];
      const voltages = ["6", "5", "1"];
      const grades   = ["A", "C", "V"];
      const values   = ["104", "105", "474"];
      const tolerances = ["F", "K", "M", "J"];
      const packings = ["K", "E", "Z"];
      const suffixes = ["D", "E", "A", "B"];
      return (
        pick(rng, template.prefixes) +
        pick(rng, codes) +
        "R" +
        pick(rng, voltages) +
        pick(rng, grades) +
        pick(rng, values) +
        pick(rng, tolerances) +
        pick(rng, packings) +
        zeroPad(Math.floor(rng() * 90 + 10), 2) +
        pick(rng, suffixes)
      );
    },
  },
  "Resistor": {
    build: (rng) => {
      const packages    = ["0402", "0603", "0805", "1206"];
      const tolerances  = ["F", "G", "J"];
      const multipliers = ["07", "10", "22", "47"];
      const values      = ["10K", "100K", "1K", "4K7", "22K", "47K", "100R", "330R"];
      return `RC${pick(rng, packages)}${pick(rng, tolerances)}R-07${pick(rng, multipliers)}${pick(rng, values)}L`;
    },
  },
  "Inductor": {
    build: (rng) => {
      const series  = ["21F", "31F", "43P"];
      const values  = ["1u0", "2u2", "4u7", "10u", "22u", "100u"];
      const grades  = ["M", "N", "K"];
      const packages = ["0402", "0603", "0805"];
      return `LQM${pick(rng, series)}${pick(rng, values)}${pick(rng, grades)}00${zeroPad(Math.floor(rng() * 9 + 1), 1)}`;
    },
  },
  "IC - Analogue": {
    build: (rng) => {
      const prefixes  = ["OPA", "LM", "AD", "MCP", "INA", "REF", "ADA", "TLV"];
      const suffixes  = ["D", "P", "T", "N", ""];
      const packings  = ["R", "", "TR"];
      return `${pick(rng, prefixes)}${zeroPad(Math.floor(rng() * 9000 + 1000), 4)}${pick(rng, suffixes)}${pick(rng, packings)}`;
    },
  },
  "IC - Logic": {
    build: (rng) => {
      const families  = ["74HC", "74LVC", "74AHC", "SN74", "74FCT"];
      const functions = ["00", "02", "04", "08", "14", "32", "86", "138", "245", "374"];
      const packages  = ["D", "N", "PW", "DBR", ""];
      return `${pick(rng, families)}${pick(rng, functions)}${pick(rng, packages)}`;
    },
  },
  "IC - Microcontroller": {
    build: (rng) => {
      const families = ["STM32", "PIC", "MSP430", "ATMEGA", "RP", "nRF"];
      const variants = ["F103", "G071", "L476", "F401", "2040", "52840", "328P", "G030"];
      const packages = ["C8T6", "CBT6", "RBT6", "VET6", "", "T"];
      return `${pick(rng, families)}${pick(rng, variants)}${pick(rng, packages)}`;
    },
  },
  "Transistor": {
    build: (rng) => {
      const prefixes = ["BC", "MMBT", "BSS", "FDV", "2N", "BFR"];
      const suffixes = ["", "A", "B", "SMD", "LT1G"];
      return `${pick(rng, prefixes)}${zeroPad(Math.floor(rng() * 8000 + 100), 4)}${pick(rng, suffixes)}`;
    },
  },
  "Diode": {
    build: (rng) => {
      const prefixes = ["1N", "BAT", "BAV", "MMSD", "BZX", "SS"];
      const suffixes = ["", "A", "T1G", "W", "RG"];
      return `${pick(rng, prefixes)}${zeroPad(Math.floor(rng() * 9000 + 100), 4)}${pick(rng, suffixes)}`;
    },
  },
  "Connector": {
    build: (rng) => {
      const prefixes = ["22-", "532610", "1-", "5-", "DF13", "BB", "JST", "ZH", "XH"];
      return `${pick(rng, prefixes)}${zeroPad(Math.floor(rng() * 99000 + 10000), 5)}-${zeroPad(Math.floor(rng() * 9 + 1), 1)}`;
    },
  },
  "Regulator": {
    build: (rng) => {
      const prefixes  = ["LDO", "LM", "AP", "MIC", "SPX", "TPS", "XC6"];
      const voltages  = ["33", "50", "18", "12", "28", "adj"];
      const packages  = ["D", "T", "SOT23", "SOT223", ""];
      return `${pick(rng, prefixes)}${zeroPad(Math.floor(rng() * 9000 + 1000), 4)}-${pick(rng, voltages)}${pick(rng, packages)}`;
    },
  },
  "DC-DC Converter": {
    build: (rng) => {
      const prefixes = ["LM", "TPS", "ISL", "LTC", "XL", "TL"];
      const suffixes = ["D", "N", "PW", "RGET", "MJE", ""];
      return `${pick(rng, prefixes)}${zeroPad(Math.floor(rng() * 9000 + 1000), 4)}${pick(rng, suffixes)}`;
    },
  },
};

export function generatePartNumber(rng, subcategory) {
  const template = PART_NUMBER_TEMPLATES[subcategory];
  if (!template) return `PART-${zeroPad(Math.floor(rng() * 99999), 5)}`;
  return template.build(rng, template);
}

export const PART_DESCRIPTIONS = {
  "Capacitor":            (partNumber) => `MLCC capacitor ${partNumber}, X5R/X7R dielectric, general-purpose decoupling and bypass.`,
  "Resistor":             (partNumber) => `Thick-film chip resistor ${partNumber}, 1% tolerance, AEC-Q200 qualified.`,
  "Inductor":             (partNumber) => `SMD wire-wound inductor ${partNumber}, suitable for power filtering and EMI suppression.`,
  "IC - Analogue":        (partNumber) => `Precision analogue IC ${partNumber}. Refer to datasheet for supply voltage and output configuration.`,
  "IC - Logic":           (partNumber) => `CMOS logic gate ${partNumber}, 3.3 V / 5 V tolerant. Standard 74-series footprint.`,
  "IC - Microcontroller": (partNumber) => `${partNumber} microcontroller.`,
  "Transistor":           (partNumber) => `BJT/MOSFET transistor ${partNumber}.`,
  "Diode":                (partNumber) => `Rectifier/Zener/Schottky diode ${partNumber}.`,
  "Connector":            (partNumber) => `${partNumber} connector.`,
  "Regulator":            (partNumber) => `Linear voltage regulator ${partNumber}.`,
  "DC-DC Converter":      (partNumber) => `Switching DC-DC converter ${partNumber}.`,
};
