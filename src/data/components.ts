import { Component } from "../types";

export const components: Component[] = [
  // CPUs
  { id: "CPU1", name: "Ryzen 5 5600X", type: "cpu", price: 180, socket: "AM4", wattage: 65, performanceScore: 65, cores: 6 },
  { id: "CPU2", name: "Ryzen 7 5800X", type: "cpu", price: 300, socket: "AM4", wattage: 105, performanceScore: 75, cores: 8 },
  { id: "CPU3", name: "Ryzen 9 5900X", type: "cpu", price: 420, socket: "AM4", wattage: 105, performanceScore: 85, cores: 12 },
  { id: "CPU4", name: "Ryzen 5 7600X", type: "cpu", price: 250, socket: "AM5", wattage: 105, performanceScore: 70, cores: 6 },
  { id: "CPU5", name: "Ryzen 7 7700X", type: "cpu", price: 350, socket: "AM5", wattage: 105, performanceScore: 80, cores: 8 },
  { id: "CPU6", name: "Ryzen 9 7900X", type: "cpu", price: 500, socket: "AM5", wattage: 170, performanceScore: 90, cores: 12 },
  { id: "CPU7", name: "Core i5-12400F", type: "cpu", price: 170, socket: "LGA1700", wattage: 65, performanceScore: 60, cores: 6 },
  { id: "CPU8", name: "Core i5-12600K", type: "cpu", price: 260, socket: "LGA1700", wattage: 125, performanceScore: 72, cores: 10 },
  { id: "CPU9", name: "Core i7-12700K", type: "cpu", price: 380, socket: "LGA1700", wattage: 125, performanceScore: 82, cores: 12 },
  { id: "CPU10", name: "Core i9-12900K", type: "cpu", price: 550, socket: "LGA1700", wattage: 125, performanceScore: 92, cores: 16 },
  { id: "CPU11", name: "Core i5-13400F", type: "cpu", price: 210, socket: "LGA1700", wattage: 65, performanceScore: 68, cores: 10 },
  { id: "CPU12", name: "Core i7-13700K", type: "cpu", price: 420, socket: "LGA1700", wattage: 125, performanceScore: 88, cores: 16 },
  { id: "CPU13", name: "Core i9-13900K", type: "cpu", price: 600, socket: "LGA1700", wattage: 125, performanceScore: 98, cores: 24 },
  { id: "CPU15", name: "Core i3-12100F", type: "cpu", price: 110, socket: "LGA1700", wattage: 58, performanceScore: 45, cores: 4 },
  { id: "CPU19", name: "Ryzen 7 7800X3D", type: "cpu", price: 450, socket: "AM5", wattage: 120, performanceScore: 95, cores: 8 },
  { id: "CPU27", name: "Ryzen 3 4100", type: "cpu", price: 90, socket: "AM4", wattage: 65, performanceScore: 35, cores: 4 },
  { id: "CPU28", name: "Ryzen 5 4500", type: "cpu", price: 100, socket: "AM4", wattage: 65, performanceScore: 40, cores: 6 },
  { id: "CPU29", name: "Intel Core i7-14700K", type: "cpu", price: 450, socket: "LGA1700", wattage: 125, performanceScore: 92, cores: 20 },
  
  // Motherboards
  { id: "MB3", name: "Gigabyte X570 Aorus Elite", type: "motherboard", price: 200, socket: "AM4", ramType: "DDR4", hasM2: true, sataPorts: 6, performanceScore: 80 },
  { id: "MB4", name: "ASRock B450M Steel Legend", type: "motherboard", price: 90, socket: "AM4", ramType: "DDR4", hasM2: true, sataPorts: 4, performanceScore: 50 },
  { id: "MB5", name: "ASUS X670E Hero", type: "motherboard", price: 450, socket: "AM5", ramType: "DDR5", hasM2: true, sataPorts: 6, performanceScore: 95 },
  { id: "MB6", name: "MSI B650M Mortar", type: "motherboard", price: 220, socket: "AM5", ramType: "DDR5", hasM2: true, sataPorts: 6, performanceScore: 75 },
  { id: "MB9", name: "ASUS Prime Z690-P", type: "motherboard", price: 220, socket: "LGA1700", ramType: "DDR4", hasM2: true, sataPorts: 6, performanceScore: 70 },
  { id: "MB10", name: "MSI Z690 Tomahawk", type: "motherboard", price: 260, socket: "LGA1700", ramType: "DDR5", hasM2: true, sataPorts: 6, performanceScore: 85 },
  { id: "MB12", name: "ASRock H610M-HDV", type: "motherboard", price: 80, socket: "LGA1700", ramType: "DDR4", hasM2: true, sataPorts: 4, performanceScore: 40 },
  { id: "MB13", name: "ASUS ROG Z790-E", type: "motherboard", price: 500, socket: "LGA1700", ramType: "DDR5", hasM2: true, sataPorts: 6, performanceScore: 98 },
  { id: "MB18", name: "Gigabyte A520M S2H", type: "motherboard", price: 75, socket: "AM4", ramType: "DDR4", hasM2: true, sataPorts: 4, performanceScore: 35 },
  { id: "MB19", name: "MSI PRO H610M-G", type: "motherboard", price: 85, socket: "LGA1700", ramType: "DDR4", hasM2: true, sataPorts: 4, performanceScore: 45 },

  // RAM
  { id: "RAM21", name: "TeamGroup Vulcan Z 16GB", type: "ram", price: 55, ramType: "DDR4", capacity: 16, performanceScore: 60 },
  { id: "RAM22", name: "G.Skill Aegis 32GB", type: "ram", price: 110, ramType: "DDR4", capacity: 32, performanceScore: 70 },
  { id: "RAM23", name: "Corsair Vengeance Pro 32GB", type: "ram", price: 140, ramType: "DDR4", capacity: 32, performanceScore: 80 },
  { id: "RAM24", name: "Kingston Fury Renegade 32GB", type: "ram", price: 240, ramType: "DDR5", capacity: 32, performanceScore: 85 },
  { id: "RAM25", name: "G.Skill Trident Z5 RGB 64GB", type: "ram", price: 400, ramType: "DDR5", capacity: 64, performanceScore: 95 },
  { id: "RAM31", name: "Corsair Vengeance LPX 8GB", type: "ram", price: 40, ramType: "DDR4", capacity: 8, performanceScore: 30 },
  { id: "RAM32", name: "Crucial 16GB DDR5-4800", type: "ram", price: 65, ramType: "DDR5", capacity: 16, performanceScore: 65 },

  // Storage
  { id: "ST33", name: "Samsung 980 1TB", type: "storage", price: 95, storageType: "NVMe", capacity: 1000, performanceScore: 75 },
  { id: "ST34", name: "WD SN350 1TB", type: "storage", price: 85, storageType: "NVMe", capacity: 1000, performanceScore: 65 },
  { id: "ST37", name: "WD SN850X 2TB", type: "storage", price: 280, storageType: "NVMe", capacity: 2000, performanceScore: 95 },
  { id: "ST43", name: "WD Blue HDD 1TB", type: "storage", price: 45, storageType: "SATA", capacity: 1000, performanceScore: 20 },
  { id: "ST52", name: "Crucial BX500 2TB", type: "storage", price: 130, storageType: "SATA", capacity: 2000, performanceScore: 50 },
  { id: "ST53", name: "Kingston A400 960GB", type: "storage", price: 70, storageType: "SATA", capacity: 960, performanceScore: 40 },
  { id: "ST54", name: "Samsung 870 EVO 500GB", type: "storage", price: 60, storageType: "SATA", capacity: 500, performanceScore: 55 },

  // GPUs
  { id: "GPU0", name: "Integrated Graphics", type: "gpu", price: 0, vram: 0, wattage: 0, performanceScore: 10 },
  { id: "GPU24", name: "RTX 4080 Super", type: "gpu", price: 1300, vram: 16, wattage: 320, performanceScore: 95 },
  { id: "GPU25", name: "GTX 1650", type: "gpu", price: 150, vram: 4, wattage: 75, performanceScore: 35 },
  { id: "GPU28", name: "RX 6650 XT", type: "gpu", price: 300, vram: 8, wattage: 180, performanceScore: 60 },
  { id: "GPU29", name: "RX 6750 XT", type: "gpu", price: 420, vram: 12, wattage: 250, performanceScore: 70 },
  { id: "GPU30", name: "RX 6950 XT", type: "gpu", price: 750, vram: 16, wattage: 335, performanceScore: 85 },
  { id: "GPU34", name: "RX 7900 XT", type: "gpu", price: 900, vram: 20, wattage: 300, performanceScore: 90 },
  { id: "GPU35", name: "RTX 4060", type: "gpu", price: 300, vram: 8, wattage: 115, performanceScore: 65 },
  { id: "GPU36", name: "RTX 4070 Super", type: "gpu", price: 600, vram: 12, wattage: 220, performanceScore: 85 },

  // PSUs
  { id: "PSU1", name: "Corsair CV450", type: "psu", price: 50, wattage: 450, performanceScore: 40, efficiency: "80+ Bronze" },
  { id: "PSU3", name: "Corsair RM650x", type: "psu", price: 110, wattage: 650, performanceScore: 75, efficiency: "80+ Gold" },
  { id: "PSU5", name: "Corsair RM850x", type: "psu", price: 150, wattage: 850, performanceScore: 85, efficiency: "80+ Gold" },
  { id: "PSU6", name: "EVGA 500 W1", type: "psu", price: 45, wattage: 500, performanceScore: 35, efficiency: "80+ White" },
  { id: "PSU13", name: "Seasonic Prime TX-850", type: "psu", price: 200, wattage: 850, performanceScore: 98, efficiency: "80+ Titanium" },
  { id: "PSU25", name: "Seasonic Prime TX-1000", type: "psu", price: 300, wattage: 1000, performanceScore: 100, efficiency: "80+ Titanium" },
];
