export default function VaultPortfolioPage() {
  return (
    <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto connection-map min-h-screen">
      <section className="mb-12">
        <h1 className="font-headline font-bold text-4xl md:text-5xl text-on-surface tracking-tight mb-2">Vault Portfolio</h1>
        <p className="text-on-surface-variant font-body text-lg">Managing 12 autonomous neural entities in live deployment.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="md:col-span-2 bg-[#35343A]/60 backdrop-blur-[12px] border border-[#aa00ff]/10 rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-8xl text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
          </div>
          <div>
            <span className="text-on-surface-variant font-label text-sm uppercase tracking-widest">Total Earnings</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-primary-container font-headline font-bold text-5xl">142.85</span>
              <span className="text-primary font-headline text-xl">BZR</span>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <span className="bg-primary-container/10 text-primary-container px-3 py-1 rounded-full text-xs font-bold">+12.4% <span className="font-normal opacity-70">this week</span></span>
            <button className="ml-auto text-primary text-sm font-medium flex items-center gap-1 hover:underline">
              Withdraw <span className="material-symbols-outlined text-sm">north_east</span>
            </button>
          </div>
        </div>

        <div className="bg-[#35343A]/60 backdrop-blur-[12px] border border-[#aa00ff]/10 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <span className="text-on-surface-variant font-label text-sm uppercase tracking-widest">Active Agents</span>
            <div className="font-headline font-bold text-4xl mt-2">08</div>
          </div>
          <div className="mt-4 flex -space-x-2">
            <div className="w-8 h-8 rounded-full border-2 border-background bg-surface-container overflow-hidden"><img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVKyzLYI2o9NeS4OuLsULbtcNCW-XdQZ4_vWxwfVp7wP9x2ziahhKXoaevgMkq7GaW2fiJ5K-VqlB_oe7C96gJpxIP8_eU4VPGUYPliqx0iVhmntpXr8b7r8NJTOsiqoVI7wP_OKX14ZnZkNNqwcQS37MRImp_TRRAv8tWIL0jspAbb--p4ZjIXTSle8iAoDvrvZZP6kxN681Ux0rmRiEy2UcI5-AziFWZMf07QlZjP9wzBqikEKZsmGascTnKSgwyMvDaVU3gokmk" alt="Avatar"/></div>
            <div className="w-8 h-8 rounded-full border-2 border-background bg-surface-container overflow-hidden"><img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR30K__rDdNlIYm9iymyi135SdYQX1kWwOKtxSQbSm2-1EMt8NIpkR5YNxmNyshmQ1-kO7BG83xuehWBCp1bYtuX8xaD3H2-zHaYeZTxf-tpNKhrYcl_C0bfdqj7xPppjh-pga7uI23MOqCxLLDNNcKTJKLF9D6oKr2CkxO1RtphU93VaD5YW1f0hYFjp4K6qYEnN1De6RuGPi130kslIIxFtFtB3ZefvelskXAaEVi4_BDaWv_QxG8eXKFPzmdbmLk3hfc5UmhK3X" alt="Avatar"/></div>
            <div className="w-8 h-8 rounded-full border-2 border-background bg-surface-container flex items-center justify-center text-[10px] font-bold text-primary">+5</div>
          </div>
        </div>

        <div className="bg-[#35343A]/60 backdrop-blur-[12px] border border-[#aa00ff]/10 rounded-xl p-6 flex flex-col justify-between border-l-4 border-l-primary-container">
          <div>
            <span className="text-on-surface-variant font-label text-sm uppercase tracking-widest">System Health</span>
            <div className="font-headline font-bold text-4xl mt-2">99.2%</div>
          </div>
          <div className="h-1.5 w-full bg-surface-container-highest rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-primary-container w-[99.2%] shadow-[0_0_8px_rgba(0,240,255,0.5)]"></div>
          </div>
          <span className="text-[10px] text-on-surface-variant mt-2">All nodes operational</span>
        </div>
      </div>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-headline font-bold text-2xl text-on-surface">Deployed Agents</h2>
          <div className="flex gap-2">
            <button className="bg-surface-container-high hover:bg-surface-container-highest p-2 rounded-lg transition-colors">
              <span className="material-symbols-outlined text-on-surface text-xl">tune</span>
            </button>
            <button className="bg-surface-container-high hover:bg-surface-container-highest p-2 rounded-lg transition-colors">
              <span className="material-symbols-outlined text-on-surface text-xl">search</span>
            </button>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-surface-container-low rounded-xl p-5 flex flex-col md:flex-row items-center gap-6 group hover:bg-surface-container-high transition-all duration-300">
            <div className="relative">
              <div className="w-16 h-16 rounded-xl bg-surface-container-highest overflow-hidden">
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrMVtWBbyxbxKImK9zqjLtm717ld3hit8lIRReVJTjqT3XhHNqmkyAaO-Z4aKBbPcYMLON5if6r1zdmO551YRNN4FLuKWFptGsfsnURuk-Vj_ACJPKMxSKqb9WYL9OXVuRd6tqqqjQ5kuNXmZwWch4m6dr7dSoDFQE0NuJUpO3SkVA4P91KxswNiIwYEz50jZtmZ2WMyRkMB0Wb0L4C8FUfCWYY59K5Quef2MNGFsWb3y5EWgoe9OhNZozx3xHiuqPnWpSQtsWceMe" alt="Aether"/>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary-container rounded-full border-2 border-surface-container-low shadow-[0_0_8px_rgba(0,240,255,0.8)]"></div>
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="font-headline font-bold text-xl text-on-surface">Aether-VII Logic Node</h3>
              <p className="text-sm text-on-surface-variant font-body">Strategy Optimization • Financial Services</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 w-full md:w-auto px-4">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-tighter text-on-surface-variant">Uptime</span>
                <span className="font-headline font-bold text-primary">1,420h</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-tighter text-on-surface-variant">Efficiency</span>
                <span className="font-headline font-bold text-on-surface">94.8%</span>
              </div>
              <div className="hidden md:flex flex-col">
                <span className="text-[10px] uppercase tracking-tighter text-on-surface-variant">Yield</span>
                <span className="font-headline font-bold text-secondary">+4.2 BZR</span>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button className="flex-grow md:flex-grow-0 bg-primary-container text-on-primary font-bold px-6 py-2.5 rounded-lg text-sm hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all">Manage</button>
              <button className="bg-surface-container-highest text-on-surface p-2.5 rounded-lg hover:bg-outline-variant transition-colors"><span className="material-symbols-outlined text-xl">more_vert</span></button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
