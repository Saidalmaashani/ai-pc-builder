import { Component, PCBuild, Purpose, Algorithm, SearchResult } from "../types";
import { components } from "../data/components";

const COMPONENT_ORDER: (keyof PCBuild)[] = ['cpu', 'motherboard', 'ram', 'storage', 'gpu', 'psu'];

interface SearchState {
  build: PCBuild;
  stepIndex: number; // Index in COMPONENT_ORDER
}

export function searchBuilds(budget: number, purpose: Purpose, algorithm: Algorithm): SearchResult[] {
  const startTime = Date.now();
  let nodesExplored = 0;
  const results: SearchResult[] = [];

  const initialState: SearchState = {
    build: {
      cpu: null,
      motherboard: null,
      ram: null,
      storage: null,
      gpu: null,
      psu: null,
      totalPrice: 0,
      totalWattage: 0,
    },
    stepIndex: 0,
  };

  if (algorithm === 'BFS') {
    const queue: SearchState[] = [initialState];
    while (queue.length > 0 && results.length < 10) {
      const current = queue.shift()!;
      nodesExplored++;
      
      if (current.stepIndex === COMPONENT_ORDER.length) {
        if (isGoal(current.build, budget, purpose)) {
          results.push({ build: current.build, nodesExplored, timeMs: Date.now() - startTime, algorithm, pathCost: current.build.totalPrice });
        }
        continue;
      }

      const nextComponents = getValidNextComponents(current, budget, purpose);
      for (const comp of nextComponents) {
        queue.push(createNextState(current, comp));
      }
    }
  } else if (algorithm === 'DFS') {
    const stack: SearchState[] = [initialState];
    while (stack.length > 0 && results.length < 10) {
      const current = stack.pop()!;
      nodesExplored++;

      if (current.stepIndex === COMPONENT_ORDER.length) {
        if (isGoal(current.build, budget, purpose)) {
          results.push({ build: current.build, nodesExplored, timeMs: Date.now() - startTime, algorithm, pathCost: current.build.totalPrice });
        }
        continue;
      }

      const nextComponents = getValidNextComponents(current, budget, purpose);
      for (const comp of nextComponents) {
        stack.push(createNextState(current, comp));
      }
    }
  } else if (algorithm === 'UCS' || algorithm === 'A*') {
    // Priority Queue based on cost
    const pq: { state: SearchState; f: number; g: number }[] = [
      { state: initialState, f: 0, g: 0 }
    ];
    
    while (pq.length > 0 && results.length < 10) {
      pq.sort((a, b) => a.f - b.f);
      const { state: current, g } = pq.shift()!;
      nodesExplored++;

      if (current.stepIndex === COMPONENT_ORDER.length) {
        if (isGoal(current.build, budget, purpose)) {
          results.push({ build: current.build, nodesExplored, timeMs: Date.now() - startTime, algorithm, pathCost: g });
        }
        continue;
      }

      const nextComponents = getValidNextComponents(current, budget, purpose);
      for (const comp of nextComponents) {
        const nextState = createNextState(current, comp);
        const nextG = nextState.build.totalPrice;
        let nextF = nextG;

        if (algorithm === 'A*') {
          // Heuristic: Minimum possible cost of remaining components
          nextF = nextG + calculateHeuristic(nextState.stepIndex);
        }

        pq.push({ state: nextState, f: nextF, g: nextG });
      }
    }
  }

  return results;
}

function calculateHeuristic(stepIndex: number): number {
  let h = 0;
  for (let i = stepIndex; i < COMPONENT_ORDER.length; i++) {
    const type = COMPONENT_ORDER[i] as any;
    const typeComponents = components.filter(c => c.type === type);
    if (typeComponents.length > 0) {
      const minPrice = Math.min(...typeComponents.map(c => c.price));
      h += minPrice;
    }
  }
  return h;
}

function getValidNextComponents(state: SearchState, budget: number, purpose: Purpose): Component[] {
  const type = COMPONENT_ORDER[state.stepIndex] as any;
  let candidates = components.filter(c => c.type === type);

  // Pruning based on budget
  candidates = candidates.filter(c => state.build.totalPrice + c.price <= budget);

  // Compatibility Checks
  candidates = candidates.filter(c => {
    if (type === 'motherboard') {
      return c.socket === state.build.cpu?.socket;
    }
    if (type === 'ram') {
      return c.ramType === state.build.motherboard?.ramType;
    }
    if (type === 'storage') {
      if (c.storageType === 'NVMe') return state.build.motherboard?.hasM2;
      return true;
    }
    if (type === 'gpu') {
      // Integrated graphics check for Office
      if (purpose === 'office' && c.id === 'gpu0') return true;
      return true;
    }
    if (type === 'psu') {
      const totalWattage = (state.build.cpu?.wattage || 0) + (state.build.gpu?.wattage || 0);
      return c.wattage! >= totalWattage + 20;
    }
    return true;
  });

  // Purpose-based Pruning
  candidates = candidates.filter(c => {
    if (purpose === 'gaming') {
      if (type === 'gpu' && c.performanceScore < 50 && c.id !== 'gpu0') return false;
      if (type === 'ram' && c.capacity! < 16) return false;
    }
    if (purpose === 'office') {
      if (type === 'gpu' && c.id !== 'gpu0' && c.price > 100) return false;
    }
    if (purpose === 'content-creation') {
      if (type === 'cpu' && c.cores! < 8) return false;
      if (type === 'ram' && c.capacity! < 32) return false;
    }
    if (purpose === 'ai-ml') {
      if (type === 'gpu' && c.vram! < 12) return false;
    }
    return true;
  });

  // Sorting for better search (Heuristic-ish)
  if (purpose === 'budget') {
    candidates.sort((a, b) => a.price - b.price);
  } else if (purpose === 'high-end') {
    candidates.sort((a, b) => b.performanceScore - a.performanceScore);
  } else if (purpose === 'gaming') {
    if (type === 'gpu') candidates.sort((a, b) => b.performanceScore - a.performanceScore);
  }

  return candidates;
}

function createNextState(current: SearchState, component: Component): SearchState {
  const build = { ...current.build };
  const type = COMPONENT_ORDER[current.stepIndex];
  (build as any)[type] = component;
  build.totalPrice += component.price;
  
  // Update total wattage (sum of CPU and GPU wattage)
  if (type === 'cpu' || type === 'gpu') {
    build.totalWattage = (build.cpu?.wattage || 0) + (build.gpu?.wattage || 0);
  }
  
  return {
    build,
    stepIndex: current.stepIndex + 1,
  };
}

function isGoal(build: PCBuild, budget: number, purpose: Purpose): boolean {
  // Check if all components are present
  if (!build.cpu || !build.motherboard || !build.ram || !build.storage || !build.gpu || !build.psu) return false;
  
  // Budget check
  if (build.totalPrice > budget) return false;

  // Purpose specific goal tests
  if (purpose === 'gaming') {
    if (build.gpu.id === 'gpu0') return false; // Gaming needs dedicated GPU
  }

  return true;
}
