export const MANUFACTURER_SEEDS = [
  { name: "Texas Instruments",      country: "US" },
  { name: "Murata Manufacturing",   country: "JP" },
  { name: "Vishay Intertechnology", country: "US" },
  { name: "STMicroelectronics",     country: "CH" },
  { name: "Infineon Technologies",  country: "DE" },
  { name: "KEMET Electronics",      country: "US" },
  { name: "Molex",                  country: "US" },
  { name: "TE Connectivity",        country: "CH" },
  { name: "Analog Devices",         country: "US" },
  { name: "TDK Corporation",        country: "JP" },
];

export const QUALIFICATION_STANDARDS_POOL = [
  "AEC-Q100",
  "AEC-Q200",
  "MIL-PRF-55365",
  "MIL-PRF-39014",
  "MIL-PRF-49470",
  "ISO 9001:2015",
  "AS9100D",
  "IATF 16949",
];

export const MANUFACTURER_STATUS_WEIGHTS = [
  { value: "approved",    weight: 7 },
  { value: "conditional", weight: 2 },
  { value: "suspended",   weight: 1 },
];

export const CATEGORY_SEEDS = [
  { family: "Passive",      subcategory: "Capacitor"            },
  { family: "Passive",      subcategory: "Resistor"             },
  { family: "Passive",      subcategory: "Inductor"             },
  { family: "Active",       subcategory: "IC - Analogue"        },
  { family: "Active",       subcategory: "IC - Logic"           },
  { family: "Active",       subcategory: "IC - Microcontroller" },
  { family: "Active",       subcategory: "Transistor"           },
  { family: "Active",       subcategory: "Diode"                },
  { family: "Interconnect", subcategory: "Connector"            },
  { family: "Power",        subcategory: "Regulator"            },
  { family: "Power",        subcategory: "DC-DC Converter"      },
];

export const PART_STATUS_WEIGHTS = [
  { value: "approved",   weight: 7 },
  { value: "draft",      weight: 1 },
  { value: "superseded", weight: 1 },
  { value: "obsolete",   weight: 1 },
];

export const OWNER_POOL = [
  "J. Hartley",
  "S. McLaren",
  "A. Patel",
  "O. Bergmann",
  "C. Nakamura",
  "F. Dupont",
  "R. Okonkwo",
];

export const PARTS_PER_MANUFACTURER = 100;

export const GENERATION_SEED = 42;

export const APPROVED_DATE_RANGE = {
  from: new Date("2020-01-01").getTime(),
  to:   Date.now(),
};

export const REVIEW_DATE_RANGE = {
  from: Date.now(),
  to:   new Date("2027-12-31").getTime(),
};
