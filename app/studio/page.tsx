export default function StudioPage() {
  return (
    <>
      {/* Studio Canvas */}
      <main className="relative w-full h-screen grid-bg pt-16 pb-24 overflow-hidden">
        {/* Connection Lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
          <defs>
            <linearGradient id="grad1" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#aa00ff', stopOpacity: 0.2 }}></stop>
              <stop offset="50%" style={{ stopColor: '#aa00ff', stopOpacity: 0.8 }}></stop>
              <stop offset="100%" style={{ stopColor: '#aa00ff', stopOpacity: 0.2 }}></stop>
            </linearGradient>
          </defs>
          <path d="M 120 220 Q 200 220, 200 340" fill="transparent" stroke="url(#grad1)" strokeWidth="2"></path>
          <path d="M 280 380 Q 350 380, 280 500" fill="transparent" stroke="url(#grad1)" strokeWidth="2"></path>
        </svg>
        {/* Nodes Layer */}
        <div className="relative w-full h-full p-6">
          {/* LLM Node */}
          <div className="absolute top-12 left-8 w-48 surface-container-high rounded-xl border border-primary/10 p-4 node-glow backdrop-blur-md bg-surface-container-high/60">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-container">psychology</span>
              </div>
              <div>
                <p className="font-headline font-bold text-sm tracking-wide text-primary">LLM Node</p>
                <p className="text-[10px] text-on-surface/50 font-medium">GPT-4o / Active</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-primary-container"></div>
              </div>
              <p className="text-[9px] text-on-surface/40 uppercase tracking-widest">Processing Logic</p>
            </div>
          </div>
          {/* Memory Node */}
          <div className="absolute top-[340px] right-8 w-44 surface-container-high rounded-xl border border-secondary/10 p-4 node-glow backdrop-blur-md bg-surface-container-high/60">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">database</span>
              </div>
              <div>
                <p className="font-headline font-bold text-sm tracking-wide text-secondary">Memory</p>
                <p className="text-[10px] text-on-surface/50 font-medium">Vector DB</p>
              </div>
            </div>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-secondary/40"></div>
              <div className="w-2 h-2 rounded-full bg-secondary/40"></div>
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
            </div>
          </div>
          {/* Action Node */}
          <div className="absolute bottom-32 left-10 w-52 surface-container-high rounded-xl border border-primary/10 p-4 node-glow backdrop-blur-md bg-surface-container-high/60">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-container">bolt</span>
              </div>
              <div>
                <p className="font-headline font-bold text-sm tracking-wide text-primary">Action Node</p>
                <p className="text-[10px] text-on-surface/50 font-medium">API Webhook</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest/50 rounded-lg p-2 border-l-2 border-primary-container">
              <code className="text-[10px] text-primary/70 font-mono">POST /v1/execute</code>
            </div>
          </div>
        </div>
        {/* Float Toolbar */}
        <div className="fixed bottom-28 left-1/2 -translate-x-1/2 w-[90%] max-w-md flex items-center justify-between bg-surface-container-highest/80 backdrop-blur-2xl rounded-2xl border border-outline-variant/20 p-2 shadow-2xl z-40">
          <div className="flex gap-1">
            <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-surface-container-high text-on-surface/60 hover:text-primary transition-all">
              <span className="material-symbols-outlined">add_box</span>
            </button>
            <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-surface-container-high text-on-surface/60 hover:text-primary transition-all">
              <span className="material-symbols-outlined">auto_fix</span>
            </button>
            <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-surface-container-high text-on-surface/60 hover:text-primary transition-all">
              <span className="material-symbols-outlined">settings_input_component</span>
            </button>
          </div>
          <button className="bg-primary-container text-on-primary font-headline font-bold text-xs px-6 py-3 rounded-xl flex items-center gap-2 active:scale-95 transition-transform shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            Publish Agent
            <span className="material-symbols-outlined text-sm">rocket_launch</span>
          </button>
        </div>
      </main>
      {/* Visual Accents */}
      <div className="fixed top-24 -right-24 w-64 h-64 bg-primary/5 blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-32 -left-24 w-80 h-80 bg-secondary/5 blur-[140px] pointer-events-none"></div>
    </>
  );
}
