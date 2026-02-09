import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[430px] mx-auto shadow-2xl pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-center">
        <h1 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight tracking-tight text-center">OD Calculator</h1>
      </header>

      <main className="flex flex-col flex-1">
        {/* Summary Card */}
        <section className="p-4 pt-2">
          <div className="relative overflow-hidden flex flex-col items-stretch justify-start rounded-2xl bg-primary p-6 text-white shadow-lg shadow-primary/30">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-[160px]">account_balance</span>
            </div>
            <div className="relative z-10 flex flex-col mb-6">
              <p className="text-white/80 text-xs font-bold tracking-widest uppercase mb-1">Total Interest Accrued</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight leading-none">₹14,250.00</span>
              </div>
            </div>
            <div className="relative z-10 pt-5 border-t border-white/20">
              <div className="grid grid-cols-2 gap-6 divide-x divide-white/20 mb-4">
                <div className="flex flex-col pr-2">
                  <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider mb-1">Current Outstanding</p>
                  <p className="text-lg font-bold truncate leading-tight">₹2,26,585.61</p>
                </div>
                <div className="flex flex-col pl-6">
                  <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider mb-1">Available Limit</p>
                  <p className="text-lg font-bold truncate leading-tight opacity-90">₹7,73,414.39</p>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 w-full mt-2">
                <div className="flex justify-between text-[10px] font-semibold text-white/90">
                  <span>22.6% Utilized</span>
                </div>
                <div className="h-2 w-full rounded-full bg-black/20 overflow-hidden">
                  <div className="h-full rounded-full bg-white/90" style={{ width: '22.6%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Calculation Period */}
        <section className="px-4 py-2">
          <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-slate-800 p-3 shadow-sm border border-slate-200 dark:border-slate-700">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Calculation Period</p>
            <div className="flex items-center justify-between gap-2">
              <div className="relative flex-1">
                <label className="absolute left-3 top-2 text-[10px] text-slate-500 uppercase font-bold">Start</label>
                <input className="w-full rounded-lg bg-slate-50 dark:bg-slate-900 pt-6 pb-2 px-3 border border-slate-200 dark:border-slate-700 font-semibold text-sm focus:border-primary focus:ring-primary outline-none" type="date" defaultValue="2023-10-01"/>
              </div>
              <div className="text-slate-300 dark:text-slate-600">
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
              <div className="relative flex-1">
                <label className="absolute left-3 top-2 text-[10px] text-slate-500 uppercase font-bold">End</label>
                <input className="w-full rounded-lg bg-slate-50 dark:bg-slate-900 pt-6 pb-2 px-3 border border-slate-200 dark:border-slate-700 font-semibold text-sm focus:border-primary focus:ring-primary outline-none" type="date" defaultValue="2023-10-31"/>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links (History) */}
        <section className="px-4 pb-2 grid grid-cols-2 gap-3">
          <Link to="/od-history" className="flex flex-col text-left bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm active:bg-slate-50 dark:active:bg-slate-700 transition-colors cursor-pointer group hover:border-primary/50 relative overflow-hidden">
            <div className="flex justify-between items-start mb-1 w-full">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">OD Limit (₹)</label>
              <div className="flex items-center gap-1 text-[10px] font-bold text-primary dark:text-blue-400 uppercase tracking-tight bg-primary/5 px-1.5 py-0.5 rounded-md">
                <span>History</span>
                <span className="material-symbols-outlined text-[12px]">history</span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-1 border-b border-slate-200 dark:border-slate-600 pb-1 mt-1">
              <span className="text-lg font-bold text-slate-900 dark:text-white">20,00,000</span>
              <div className="flex items-center justify-center size-7 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[18px]">edit</span>
              </div>
            </div>
          </Link>
          <Link to="/roi-history" className="flex flex-col text-left bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm active:bg-slate-50 dark:active:bg-slate-700 transition-colors cursor-pointer group hover:border-primary/50 relative overflow-hidden">
            <div className="flex justify-between items-start mb-1 w-full">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Int. Rate (%)</label>
              <div className="flex items-center gap-1 text-[10px] font-bold text-primary dark:text-blue-400 uppercase tracking-tight bg-primary/5 px-1.5 py-0.5 rounded-md">
                <span>History</span>
                <span className="material-symbols-outlined text-[12px]">history</span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-1 border-b border-slate-200 dark:border-slate-600 pb-1 mt-1">
              <span className="text-lg font-bold text-slate-900 dark:text-white">12.50</span>
              <div className="flex items-center justify-center size-7 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[18px]">edit</span>
              </div>
            </div>
          </Link>
        </section>

        {/* Transactions List */}
        <section className="flex flex-col px-4 pt-2 gap-4">
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight">Transactions in Period</h3>
              <Link to="/ledger-all" className="text-primary text-sm font-bold hover:underline">View All</Link>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Showing records from 10/01/2023 to 10/31/2023</p>
          </div>
          <div className="flex flex-col gap-3">
            {/* Transaction Item 1 */}
            <div className="flex flex-col p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm gap-2">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 shrink-0">
                    <span className="material-symbols-outlined">arrow_upward</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Withdrawal</p>
                    <p className="text-xs text-slate-500 font-medium leading-tight mt-0.5">25 Oct • ATM-4021</p>
                  </div>
                </div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">- ₹15,000</p>
              </div>
              <div className="pl-[52px]">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                    Period: Oct 25 - Oct 31
                </span>
              </div>
            </div>

             {/* Transaction Item 2 */}
            <div className="flex flex-col p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm gap-2">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 shrink-0">
                    <span className="material-symbols-outlined">arrow_downward</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Deposit</p>
                    <p className="text-xs text-slate-500 font-medium leading-tight mt-0.5">20 Oct • UPI Transfer</p>
                  </div>
                </div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">+ ₹50,000</p>
              </div>
              <div className="pl-[52px]">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                    Period: Oct 20 - Oct 25
                </span>
              </div>
            </div>

             {/* Transaction Item 3 */}
            <div className="flex flex-col p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm gap-2">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 shrink-0">
                    <span className="material-symbols-outlined">arrow_upward</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Interest Applied</p>
                    <p className="text-xs text-slate-500 font-medium leading-tight mt-0.5">01 Oct • Period Start</p>
                  </div>
                </div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">- ₹1,240</p>
              </div>
              <div className="pl-[52px]">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                    Period: Oct 01 - Oct 20
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FAB */}
      <button className="fixed right-6 bottom-24 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/40 transition-transform active:scale-95 hover:bg-primary/90">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] grid grid-cols-3 items-center justify-items-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-2 pb-6 z-40">
        <Link to="/" className="flex flex-col items-center gap-1 text-primary w-full group cursor-pointer">
          <span className="material-symbols-outlined group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link to="/upload" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors w-full group cursor-pointer">
          <span className="material-symbols-outlined group-hover:scale-110 transition-transform">checklist</span>
          <span className="text-[10px] font-bold">Reconcile</span>
        </Link>
        <Link to="/report" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors w-full group cursor-pointer">
          <span className="material-symbols-outlined group-hover:scale-110 transition-transform">analytics</span>
          <span className="text-[10px] font-bold">Reports</span>
        </Link>
      </nav>
    </div>
  )
}
