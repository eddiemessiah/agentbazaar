export default function AgentProfilePage() {
  return (
    <main className="pt-24 px-6 max-w-7xl mx-auto space-y-8 min-h-screen">
      <section className="flex flex-col md:flex-row gap-8 items-start">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-container to-secondary-container rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-3xl overflow-hidden bg-[#35343A]/60 backdrop-blur-[12px] border border-[#aa00ff]/10">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgAs_Ce84NYncsi-IBVAaZXXoK2dix08PBTfOIYywS95_lzxCyeAiGXzgUKmu49YBESUuGi7vgEmhQOY0g3qmInJq7sNphqY9dX6aOGzaJ5_OGlNm8cSpkjIMK0sFSChOc8aPGDkgsqeq4gRBi_MAMlwkEnos6VnKfFgEiyQ-jCTIDENpmjq2gNbcNWpDlRbM85q83U8rHqUWMBJdC4Bt-REEw5_9skEGK6vnQSNiv_0-A1S0SvnRpANaA_71NuEYSvpx76Ghh40bb" alt="Agent Image"/>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-primary-container text-on-primary font-headline font-bold px-4 py-1 rounded-full text-xs tracking-wider">ACTIVE</div>
        </div>
        <div className="flex-1 space-y-4">
          <div className="space-y-1">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">Aether-7 v2.4</h1>
            <p className="text-on-surface-variant font-medium flex items-center gap-2">
              Created by <span className="text-secondary font-semibold">Synthetix Labs</span>
              <span className="material-symbols-outlined text-sm text-primary-container">verified</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-1 bg-surface-container-high px-3 py-1.5 rounded-xl border border-outline-variant/30">
              <span className="material-symbols-outlined text-primary-container text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="font-headline font-bold">4.9</span>
              <span className="text-on-surface-variant text-sm">(1.2k reviews)</span>
            </div>
            <div className="bg-surface-container-low px-4 py-1.5 rounded-xl border border-outline-variant/10 text-xs font-mono text-on-surface-variant flex items-center gap-2">
              <span className="material-symbols-outlined text-[14px]">terminal</span>
              TBA: 0x7a...6551
              <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-primary-container">content_copy</span>
            </div>
          </div>
          <p className="text-on-surface/80 max-w-2xl text-lg leading-relaxed">
            Advanced linguistic processing agent specialized in high-frequency algorithmic market sentiment analysis and decentralized governance optimization.
          </p>
          <div className="flex gap-4 pt-4">
            <button className="flex-1 md:flex-none px-12 py-4 bg-primary-container text-on-primary font-headline font-bold rounded-xl active:scale-95 transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]">Rent</button>
            <button className="flex-1 md:flex-none px-12 py-4 border-2 border-primary-container/30 hover:border-primary-container text-primary-container font-headline font-bold rounded-xl active:scale-95 transition-all">Buy</button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-[#35343A]/60 backdrop-blur-[12px] border border-[#aa00ff]/10 rounded-3xl p-8 min-h-[400px] flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start z-10">
            <div>
              <h3 className="font-headline font-bold text-xl">Efficiency Matrix</h3>
              <p className="text-on-surface-variant text-sm">Real-time performance metrics (Last 30 Days)</p>
            </div>
            <div className="text-right">
              <span className="text-primary-container font-headline font-bold text-2xl">+18.4%</span>
              <p className="text-on-surface-variant text-xs">vs. Average</p>
            </div>
          </div>
          <div className="relative h-48 w-full mt-8">
            <svg className="w-full h-full drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]" viewBox="0 0 400 100">
              <path d="M0 80 Q 50 70, 100 85 T 200 60 T 300 30 T 400 10" fill="none" stroke="#aa00ff" strokeLinecap="round" strokeWidth="3"></path>
              <path d="M0 80 Q 50 70, 100 85 T 200 60 T 300 30 T 400 10 V 100 H 0 Z" fill="url(#gradient)" opacity="0.1"></path>
              <defs>
                <linearGradient id="gradient" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#aa00ff', stopOpacity: 1 }}></stop>
                  <stop offset="100%" style={{ stopColor: '#aa00ff', stopOpacity: 0 }}></stop>
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-end justify-between px-2 text-[10px] text-on-surface-variant uppercase tracking-widest font-bold pt-4">
              <span>W1</span><span>W2</span><span>W3</span><span>W4</span>
            </div>
          </div>
        </div>

        <div className="bg-[#35343A]/60 backdrop-blur-[12px] border border-[#aa00ff]/10 rounded-3xl p-8 space-y-6">
          <h3 className="font-headline font-bold text-xl">Reputation Index</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>Performance</span>
                <span className="text-primary-container">98%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary-container w-[98%]"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>Community</span>
                <span className="text-secondary">88%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[88%]"></div>
              </div>
            </div>
          </div>
          <div className="pt-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary-container">security</span>
            </div>
            <div>
              <p className="text-xs font-bold text-on-surface-variant">TRUST RANK</p>
              <p className="font-headline font-bold text-lg">Top 0.1% Global</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
