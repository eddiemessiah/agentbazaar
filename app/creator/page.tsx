export default function CreatorDashboardPage() {
  return (
    <main className="min-h-screen pt-24 pb-32 px-6 max-w-7xl mx-auto connection-map">
      <section className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-headline font-bold text-4xl md:text-5xl text-primary mb-2 tracking-tight">Creator Studio</h1>
            <p className="text-on-surface-variant max-w-lg">Manage your autonomous agents, monitor real-time performance, and scale your neural workforce.</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-surface-container-high text-on-surface px-6 py-3 rounded-xl font-medium border border-outline-variant/20 hover:bg-surface-container-highest transition-all active:scale-95">
              Download Report
            </button>
            <button className="bg-primary-container text-on-primary-container px-6 py-3 rounded-xl font-bold shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all active:scale-95">
              Withdraw Funds
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="md:col-span-2 bg-[#35343A]/60 backdrop-blur-[20px] border border-[#aa00ff]/10 rounded-xl p-8 flex flex-col justify-between min-h-[300px] relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-on-surface-variant mb-1">
              <span className="material-symbols-outlined text-sm">payments</span>
              <span className="text-sm font-medium tracking-wider">TOTAL REVENUE</span>
            </div>
            <div className="text-5xl font-headline font-bold text-primary mb-6">42.85 <span className="text-2xl">ETH</span></div>
            <div className="flex items-end gap-1 h-32 mt-4">
              <div className="bg-primary/10 w-full h-1/4 rounded-t-sm"></div>
              <div className="bg-primary/20 w-full h-2/5 rounded-t-sm"></div>
              <div className="bg-primary/10 w-full h-1/3 rounded-t-sm"></div>
              <div className="bg-primary/30 w-full h-3/5 rounded-t-sm"></div>
              <div className="bg-primary/40 w-full h-1/2 rounded-t-sm"></div>
              <div className="bg-primary/60 w-full h-3/4 rounded-t-sm"></div>
              <div className="bg-primary-container w-full h-full rounded-t-sm shadow-[0_0_15px_rgba(0,240,255,0.3)]"></div>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[12rem]" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/10 flex items-center justify-between">
            <div>
              <div className="text-xs text-on-surface-variant font-medium mb-1 tracking-widest uppercase">Active Agents</div>
              <div className="text-3xl font-headline font-bold text-on-surface">12</div>
            </div>
            <div className="w-12 h-12 rounded-lg bg-secondary-container/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary">smart_toy</span>
            </div>
          </div>
          <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/10 flex items-center justify-between">
            <div>
              <div className="text-xs text-on-surface-variant font-medium mb-1 tracking-widest uppercase">System Uptime</div>
              <div className="text-3xl font-headline font-bold text-on-surface">99.9%</div>
            </div>
            <div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary-container">speed</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-6 border border-primary/20 flex items-center justify-between">
            <div>
              <div className="text-xs text-primary font-medium mb-1 tracking-widest uppercase">Pending Clearance</div>
              <div className="text-3xl font-headline font-bold text-primary">3.41 ETH</div>
            </div>
            <span className="material-symbols-outlined text-primary/40">lock_clock</span>
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-headline font-bold text-2xl">Published Agents</h2>
          <div className="flex items-center gap-2 text-primary text-sm font-medium cursor-pointer hover:underline">
            View All Activity <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-surface-container hover:bg-surface-container-high transition-colors rounded-xl p-5 group flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-highest flex-shrink-0">
              <img alt="Agent Alpha" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhUnD7zbMAure7Wso7MOKVH1jS3rVV_G2GVloveQ4UzYjEWS2MmxZedIVsGIra6J-ggCrx0_WKKdTPg_bGv9kwxK-mbKRqQKypZSvu_0OgEovVbd6tkefxkCQ_jjsETQ_bb3VCxK1EbPXKrUWoITh_V0EeUW_udMo6ENi_DWDSGvqHQ6UcsGPiXnBWq0xfk88tzpqKfLnwO372u23RQI0-QQsbBsmboaEqRMExi-ITTl1NGWk_Bb7WFujQHym_eRqhhFdw7RfVg9Oh"/>
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="font-bold text-lg text-on-surface">Sentiment-X Voyager</h3>
              <p className="text-on-surface-variant text-sm">Financial analysis & prediction</p>
            </div>
            <div className="grid grid-cols-3 gap-8 md:gap-12 px-4">
              <div className="text-center">
                <div className="text-xs text-on-surface-variant font-medium uppercase mb-1">Sales</div>
                <div className="font-headline font-bold">142</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-on-surface-variant font-medium uppercase mb-1">Rentals</div>
                <div className="font-headline font-bold">893</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-on-surface-variant font-medium uppercase mb-1">Success</div>
                <div className="font-headline font-bold text-primary-container">94%</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Active</div>
              <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">more_vert</button>
            </div>
          </div>
          
          <div className="bg-surface-container hover:bg-surface-container-high transition-colors rounded-xl p-5 group flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-highest flex-shrink-0">
              <img alt="Agent Beta" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWK_ecst7YhhbeTcZ8nzXLKM7Kn7Aj3y4p4dccpdxMGli0qGZWcasMrs47bxv03VcbZcz1UpBp10dsnwMLKzw19Dzkh4_U1JOeBofRjUh-zz0XIg2XwE7ckzotZBPOjhvSvFG5BO0iILFcGUru6bDjx0agwG5XHQ-HPYo_uPGPHp-Se1rtRN1tX0i8prkaVb1TnM5dBKxu8VAX_7NmxtcJ2WrsElUTyMNB3Ldo-AAsNhzR3AZceuu0C8dA9F6TThXQNNYTbRRhlmAo"/>
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="font-bold text-lg text-on-surface">Cortex-9 Neural Bridge</h3>
              <p className="text-on-surface-variant text-sm">Cross-chain liquidity management</p>
            </div>
            <div className="grid grid-cols-3 gap-8 md:gap-12 px-4">
              <div className="text-center">
                <div className="text-xs text-on-surface-variant font-medium uppercase mb-1">Sales</div>
                <div className="font-headline font-bold">67</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-on-surface-variant font-medium uppercase mb-1">Rentals</div>
                <div className="font-headline font-bold">2.1k</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-on-surface-variant font-medium uppercase mb-1">Success</div>
                <div className="font-headline font-bold text-primary-container">88%</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-secondary/10 text-secondary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Idle</div>
              <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">more_vert</button>
            </div>
          </div>
        </div>
      </section>

      <button className="fixed bottom-28 right-8 w-16 h-16 bg-primary-container text-on-primary-container rounded-full shadow-[0_8px_32px_rgba(0,240,255,0.3)] hover:scale-110 active:scale-90 transition-transform flex items-center justify-center z-50">
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>
    </main>
  );
}
