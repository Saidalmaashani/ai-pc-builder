import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Layout, 
  Database, 
  HardDrive, 
  Zap, 
  ShieldCheck, 
  Search, 
  ChevronRight, 
  AlertCircle,
  Info,
  DollarSign,
  Monitor,
  Trophy,
  Clock,
  Layers,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Purpose, Algorithm, SearchResult, PCBuild } from './types';
import { cn } from './lib/utils';

import { components } from './data/components';

export default function App() {
  const [activeTab, setActiveTab] = useState<'config' | 'catalog' | 'comparison'>('config');
  const [budget, setBudget] = useState<number>(1500);
  const [purpose, setPurpose] = useState<Purpose>('gaming');
  const [algorithm, setAlgorithm] = useState<Algorithm>('UCS');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [comparisonResults, setComparisonResults] = useState<Record<Algorithm, SearchResult[] | null>>({
    'BFS': null,
    'DFS': null,
    'UCS': null,
    'A*': null
  });

  const handleSearch = async (algOverride?: Algorithm) => {
    const alg = algOverride || algorithm;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ budget, purpose, algorithm: alg }),
      });
      
      if (!response.ok) throw new Error('Failed to fetch builds');
      
      const data = await response.json();
      if (algOverride) return data;
      
      setResults(data);
      if (data.length === 0) {
        setError('No valid builds found for this budget and purpose.');
      }
    } catch (err) {
      setError('An error occurred while searching for builds.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const runComparison = async () => {
    setLoading(true);
    const algs: Algorithm[] = ['BFS', 'DFS', 'UCS', 'A*'];
    const newCompResults: any = {};
    
    for (const alg of algs) {
      try {
        const data = await handleSearch(alg);
        newCompResults[alg] = data;
      } catch (e) {
        newCompResults[alg] = [];
      }
    }
    
    setComparisonResults(newCompResults);
    setLoading(false);
  };

  const exportToCSV = () => {
    if (results.length === 0) return;
    
    let csvContent = "Build #,Total Price,CPU,Motherboard,RAM,Storage,GPU,PSU,Wattage\n";
    
    results.forEach((res, idx) => {
      const b = res.build;
      const row = [
        idx + 1,
        b.totalPrice,
        b.cpu?.name || "",
        b.motherboard?.name || "",
        b.ram?.name || "",
        b.storage?.name || "",
        b.gpu?.name || "",
        b.psu?.name || "",
        b.totalWattage
      ].map(val => `"${val}"`).join(",");
      csvContent += row + "\n";
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pc_build_report_${purpose}_${budget}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadCatalog = () => {
    const blob = new Blob([JSON.stringify(components, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pc_components_catalog.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Initial search
  useEffect(() => {
    handleSearch();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-orange-500/30">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-900/20">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight">AI PC Builder</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium">Search-Based Configurator</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
            {(['config', 'catalog', 'comparison'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all",
                  activeTab === tab ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={downloadCatalog}
              className="hidden lg:flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              Catalog JSON
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'config' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar Controls */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-orange-500" />
                  Configuration
                </h2>
                
                <div className="space-y-6">
                  {/* Budget */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center justify-between">
                      Budget Limit
                      <span className="text-orange-500">${budget}</span>
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="number" 
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all font-mono"
                      />
                    </div>
                  </div>

                  {/* Purpose */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Intended Purpose</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['gaming', 'office', 'content-creation', 'ai-ml', 'budget', 'high-end'] as Purpose[]).map((p) => (
                        <button
                          key={p}
                          onClick={() => setPurpose(p)}
                          className={cn(
                            "py-2 px-3 rounded-xl text-xs font-medium border transition-all capitalize",
                            purpose === p 
                              ? "bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-900/20" 
                              : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                          )}
                        >
                          {p.replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Algorithm */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Search Algorithm</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['BFS', 'DFS', 'UCS', 'A*'] as Algorithm[]).map((alg) => (
                        <button
                          key={alg}
                          onClick={() => setAlgorithm(alg)}
                          className={cn(
                            "py-2 rounded-xl text-xs font-bold border transition-all",
                            algorithm === alg 
                              ? "bg-white border-white text-black" 
                              : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                          )}
                        >
                          {alg}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-2 italic">
                      {algorithm === 'BFS' && "Explores all possibilities level by level. Guarantees shortest path but uses more memory."}
                      {algorithm === 'DFS' && "Explores deep into branches first. Memory efficient but might find sub-optimal solutions."}
                      {algorithm === 'UCS' && "Expands lowest cost nodes first. Guarantees the cheapest valid build."}
                      {algorithm === 'A*' && "Uses a heuristic (remaining min cost) to guide search efficiently towards the cheapest build."}
                    </p>
                  </div>

                  <button 
                    onClick={() => handleSearch()}
                    disabled={loading}
                    className="w-full bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-900/20 transition-all flex items-center justify-center gap-2 group"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        Generate Builds
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Algorithm Comparison Card */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Search Metrics
                </h3>
                {results.length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-400">Nodes Explored</span>
                      <span className="text-sm font-mono font-bold text-orange-400">{results[0].nodesExplored}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-400">Execution Time</span>
                      <span className="text-sm font-mono font-bold text-orange-400">{results[0].timeMs}ms</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-400">Optimality</span>
                      <span className={cn(
                        "text-xs font-bold",
                        (algorithm === 'UCS' || algorithm === 'A*' || algorithm === 'BFS') ? "text-green-500" : "text-yellow-500"
                      )}>
                        {(algorithm === 'UCS' || algorithm === 'A*' || algorithm === 'BFS') ? "OPTIMAL" : "SUB-OPTIMAL"}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-600 italic">Run a search to see performance metrics...</p>
                )}
              </div>
            </aside>

            {/* Results Area */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">Recommended Builds</h2>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={exportToCSV}
                    className="text-xs font-bold text-zinc-400 hover:text-white flex items-center gap-1 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 transition-all"
                  >
                    <Download className="w-3 h-3" />
                    Export Report (Excel)
                  </button>
                  <span className="text-xs font-medium text-zinc-500 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800">
                    {results.length} results found
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-20 space-y-4"
                  >
                    <div className="w-12 h-12 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
                    <p className="text-zinc-500 font-medium animate-pulse">Exploring state space...</p>
                  </motion.div>
                ) : error ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 flex flex-col items-center text-center space-y-3"
                  >
                    <AlertCircle className="w-12 h-12 text-red-500" />
                    <h3 className="text-lg font-bold text-red-500">No Builds Found</h3>
                    <p className="text-zinc-400 max-w-md">{error}</p>
                  </motion.div>
                ) : (
                  <motion.div 
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {results.map((res, idx) => (
                      <BuildCard key={idx} build={res.build} index={idx} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-zinc-800 bg-zinc-900/50">
              <h2 className="text-xl font-bold">Component Catalog</h2>
              <p className="text-sm text-zinc-500">Full dataset loaded from Excel source</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-950 text-zinc-500 uppercase text-[10px] font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Specs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {components.map((comp) => (
                    <tr key={comp.id} className="hover:bg-zinc-800/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-orange-500">{comp.id}</td>
                      <td className="px-6 py-4 font-bold">{comp.name}</td>
                      <td className="px-6 py-4 capitalize">{comp.type}</td>
                      <td className="px-6 py-4">${comp.price}</td>
                      <td className="px-6 py-4 text-zinc-500">
                        {comp.socket && `Socket: ${comp.socket}, `}
                        {comp.cores && `${comp.cores} Cores, `}
                        {comp.ramType && `RAM: ${comp.ramType}, `}
                        {comp.wattage && `${comp.wattage}W`}
                        {comp.capacity && `${comp.capacity}GB/MB`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'comparison' && (
          <div className="space-y-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center space-y-6">
              <div className="max-w-md mx-auto space-y-2">
                <h2 className="text-2xl font-bold">Algorithm Comparison</h2>
                <p className="text-zinc-400">Run all algorithms simultaneously to compare their performance, completeness, and optimality.</p>
              </div>
              <button 
                onClick={runComparison}
                disabled={loading}
                className="bg-white text-black font-bold px-8 py-3 rounded-xl hover:bg-zinc-200 transition-all disabled:opacity-50"
              >
                {loading ? "Running Experiments..." : "Run Comparison Experiment"}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(['BFS', 'DFS', 'UCS', 'A*'] as Algorithm[]).map((alg) => (
                <div key={alg} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-xl">{alg}</h3>
                    {comparisonResults[alg] && (
                      <span className="text-[10px] font-bold bg-green-500/20 text-green-500 px-2 py-0.5 rounded uppercase">Done</span>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Nodes</span>
                      <span className="font-mono text-zinc-300">{comparisonResults[alg]?.[0]?.nodesExplored || '-'}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Time</span>
                      <span className="font-mono text-zinc-300">{comparisonResults[alg]?.[0]?.timeMs ? `${comparisonResults[alg]?.[0]?.timeMs}ms` : '-'}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Best Price</span>
                      <span className="font-mono text-orange-500">{comparisonResults[alg]?.[0]?.build.totalPrice ? `$${comparisonResults[alg]?.[0]?.build.totalPrice}` : '-'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

interface BuildCardProps {
  key?: React.Key;
  build: PCBuild;
  index: number;
}

function BuildCard({ build, index }: BuildCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-orange-500/50 transition-all group shadow-2xl"
    >
      <div className="p-6 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-zinc-950 rounded-xl flex items-center justify-center border border-zinc-800 group-hover:border-orange-500/30 transition-colors">
            <Trophy className={cn("w-6 h-6", index === 0 ? "text-orange-500" : "text-zinc-500")} />
          </div>
          <div>
            <h3 className="font-bold text-lg">Optimal Configuration #{index + 1}</h3>
            <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Balanced Build</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-green-500" /> Fully Compatible</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-white tracking-tighter">${build.totalPrice}</div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Total Investment</div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <ComponentItem icon={<Cpu className="w-4 h-4" />} label="Processor" name={build.cpu?.name} price={build.cpu?.price} />
          <ComponentItem icon={<Layout className="w-4 h-4" />} label="Motherboard" name={build.motherboard?.name} price={build.motherboard?.price} />
          <ComponentItem icon={<Database className="w-4 h-4" />} label="Memory" name={build.ram?.name} price={build.ram?.price} />
        </div>
        <div className="space-y-4">
          <ComponentItem icon={<HardDrive className="w-4 h-4" />} label="Storage" name={build.storage?.name} price={build.storage?.price} />
          <ComponentItem icon={<Monitor className="w-4 h-4" />} label="Graphics" name={build.gpu?.name} price={build.gpu?.price} />
          <ComponentItem icon={<Zap className="w-4 h-4" />} label="Power Supply" name={build.psu?.name} price={build.psu?.price} />
        </div>
      </div>

      <div className="px-6 py-4 bg-zinc-950/50 border-t border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-zinc-500 font-bold">Power Draw</span>
            <span className="text-xs font-mono font-bold text-zinc-300">{build.totalWattage}W Estimated</span>
          </div>
          <div className="w-px h-8 bg-zinc-800" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-zinc-500 font-bold">Efficiency</span>
            <span className="text-xs font-mono font-bold text-zinc-300">{build.psu?.efficiency || "80+ Rated"}</span>
          </div>
        </div>
        <button className="text-xs font-bold text-orange-500 hover:text-orange-400 flex items-center gap-1 group/btn">
          View Full Specs
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

function ComponentItem({ icon, label, name, price }: { icon: React.ReactNode, label: string, name?: string, price?: number }) {
  return (
    <div className="flex items-start gap-3 group/item">
      <div className="mt-1 w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-500 group-hover/item:text-orange-500 group-hover/item:border-orange-500/30 transition-all">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">{label}</div>
        <div className="text-sm font-semibold text-zinc-200 line-clamp-1">{name || 'Not Selected'}</div>
      </div>
      <div className="text-sm font-mono text-zinc-500">${price || 0}</div>
    </div>
  );
}
