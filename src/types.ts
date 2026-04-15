export type ComponentType = 'cpu' | 'motherboard' | 'ram' | 'storage' | 'gpu' | 'psu';

export interface Component {
  id: string;
  name: string;
  type: ComponentType;
  price: number;
  
  // Compatibility
  socket?: string;         // For CPU and Motherboard
  ramType?: string;        // For Motherboard and RAM (e.g., DDR4, DDR5)
  storageType?: 'SATA' | 'NVMe'; // For Storage
  hasM2?: boolean;         // For Motherboard
  sataPorts?: number;      // For Motherboard
  wattage?: number;        // For PSU (output) or CPU/GPU (consumption)
  
  // Purpose-related
  cores?: number;          // For CPU
  vram?: number;           // For GPU
  capacity?: number;       // For RAM (GB) or Storage (GB)
  efficiency?: string;     // For PSU (e.g., 80+ Gold)
  performanceScore: number; // 1-100 scale for ranking
}

export interface PCBuild {
  cpu: Component | null;
  motherboard: Component | null;
  ram: Component | null;
  storage: Component | null;
  gpu: Component | null;
  psu: Component | null;
  totalPrice: number;
  totalWattage: number;
}

export type Purpose = 'gaming' | 'office' | 'content-creation' | 'ai-ml' | 'budget' | 'high-end';
export type Algorithm = 'BFS' | 'DFS' | 'UCS' | 'A*';

export interface SearchResult {
  build: PCBuild;
  nodesExplored: number;
  timeMs: number;
  algorithm: Algorithm;
  pathCost: number;
}
