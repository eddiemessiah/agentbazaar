import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })

export const metadata: Metadata = {
  title: 'Neural Bazaar',
  description: 'Decentralized AI agent marketplace on the 0G Network',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary overflow-x-hidden min-h-screen`}>
        {/* TopAppBar */}
        <header className="fixed top-0 w-full z-50 bg-[#131318]/80 backdrop-blur-xl shadow-[0_0_20px_rgba(0,240,255,0.05)] flex justify-between items-center px-6 h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-surface-container-high border border-primary/20 flex items-center justify-center overflow-hidden">
              <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP6FdnOPdayQYzRF2n6hzo2LdlK3gCVCDCUrrd0xzzL0GsG7bxehKUsyKyanj9plwFFQFxqxaZou059UPlfSDU2hfH286KfHjf8b8rgud_PnOoyxPsh4eZCQoKxVJhuMbDXDNm8w-H-jdg_AWovFnWKQEGwE0nxXCSbNnF0hZIx4cLWzmLbZOcqkXLQxKRqEXBuKZig4FJDSoA2njRhqHH9cpNNG5CEh1IJOA9T1EzpsFyYNmInHQkcX7HFYVfJs1Q3Ik_jxR_hgKr"/>
            </div>
            <h1 className="text-[#aa00ff] font-['Space_Grotesk'] font-black italic text-xl tracking-tight">Neural Bazaar</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-[#aa00ff] hover:bg-[#1f1f25] transition-colors active:scale-95 duration-200 p-2 rounded-full">notifications</button>
          </div>
          <div className="bg-gradient-to-r from-[#aa00ff]/10 to-transparent h-[1px] w-full absolute bottom-0"></div>
        </header>

        {children}

        {/* BottomNavBar */}
        <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-[#131318]/90 backdrop-blur-2xl border-t border-[#aa00ff]/10 z-50">
          <a className="flex flex-col items-center justify-center text-[#e4e1e9]/40 hover:text-[#e8c9ff] active:scale-90 transition-transform" href="/market">
            <span className="material-symbols-outlined">explore</span>
            <span className="font-['Inter'] text-[10px] font-medium tracking-wide">Market</span>
          </a>
          <a className="flex flex-col items-center justify-center text-[#aa00ff] bg-[#aa00ff]/10 rounded-xl px-3 py-1 active:scale-90 transition-transform" href="/studio">
            <span className="material-symbols-outlined">hub</span>
            <span className="font-['Inter'] text-[10px] font-medium tracking-wide">Studio</span>
          </a>
          <a className="flex flex-col items-center justify-center text-[#e4e1e9]/40 hover:text-[#e8c9ff] active:scale-90 transition-transform" href="/vault">
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <span className="font-['Inter'] text-[10px] font-medium tracking-wide">Vault</span>
          </a>
          <a className="flex flex-col items-center justify-center text-[#e4e1e9]/40 hover:text-[#e8c9ff] active:scale-90 transition-transform" href="/dashboard">
            <span className="material-symbols-outlined">monitoring</span>
            <span className="font-['Inter'] text-[10px] font-medium tracking-wide">Dashboard</span>
          </a>
          <a className="flex flex-col items-center justify-center text-[#e4e1e9]/40 hover:text-[#e8c9ff] active:scale-90 transition-transform" href="/profile">
            <span className="material-symbols-outlined">person</span>
            <span className="font-['Inter'] text-[10px] font-medium tracking-wide">Profile</span>
          </a>
        </nav>
      </body>
    </html>
  )
}
