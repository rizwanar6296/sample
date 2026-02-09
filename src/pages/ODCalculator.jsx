import { Link, useNavigate } from 'react-router-dom'

export default function ODCalculator() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[430px] mx-auto shadow-2xl pb-24">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center px-4 py-3 justify-between">
          <div className="size-10"></div>
          <h1 className="text-slate-900 dark:text-white text-[17px] font-bold tracking-tight">OD Calculator</h1>
          <div className="size-10"></div>
        </div>
      </header>

      <main className="flex flex-col flex-1">
        <div className="px-5 pt-5 space-y-4">
          <div className="bg-primary/5 dark:bg-primary/10 border border-primary/10 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary/10 p-1.5 rounded-lg">
                <span className="material-symbols-outlined text-primary text-xl">calendar_month</span>
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Calculation Period</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Start Date</label>
                <input className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold py-2 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 w-full outline-none" type="date" defaultValue="2023-10-01"/>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">End Date</label>
                <input className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold py-2 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 w-full outline-none" type="date" defaultValue="2024-03-31"/>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm group hover:border-primary/30 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">OD Limit</label>
                <span className="material-symbols-outlined text-base text-slate-300 group-hover:text-primary transition-colors">edit</span>
              </div>
              <div className="flex items-baseline">
                <span className="text-sm font-bold text-slate-400 mr-1">₹</span>
                <input className="w-full bg-transparent border-none p-0 text-xl font-extrabold text-slate-900 dark:text-white focus:ring-0 outline-none" type="text" defaultValue="10,00,000"/>
              </div>
              <p className="text-[9px] text-slate-400 mt-1 font-bold">10.00 Lakhs</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm group hover:border-primary/30 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">Int. Rate</label>
                <span className="material-symbols-outlined text-base text-slate-300 group-hover:text-primary transition-colors">edit</span>
              </div>
              <div className="flex items-baseline justify-between">
                <input className="w-full bg-transparent border-none p-0 text-xl font-extrabold text-slate-900 dark:text-white focus:ring-0 outline-none" type="text" defaultValue="12.50"/>
                <span className="text-xs font-bold text-slate-400">% p.a.</span>
              </div>
              <p className="text-[9px] text-slate-400 mt-1 font-bold">Daily Reducing</p>
            </div>
          </div>
        </div>

        <div className="px-5 mt-6 mb-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary/10 p-1.5 rounded-lg">
                <span className="material-symbols-outlined text-primary text-xl">add_circle</span>
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">New Transaction</h3>
            </div>
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Date</label>
                  <input className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 outline-none" type="date" defaultValue="2023-10-15"/>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Type</label>
                  <div className="relative">
                    <select className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 w-full appearance-none outline-none">
                      <option>Withdrawal</option>
                      <option>Repayment</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">expand_more</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Amount (₹)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">₹</span>
                  <input className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 w-full pl-9 outline-none" placeholder="e.g. 1,00,000" type="text"/>
                </div>
              </div>
            </div>
            <button className="w-full bg-primary hover:bg-[#003662] text-white py-3.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-lg">add</span>
              Add to Timeline
            </button>
          </div>
        </div>

        <div className="flex-1 pb-10">
          <div className="px-5 pb-5 flex items-center justify-between">
            <h3 className="text-slate-900 dark:text-white text-lg font-extrabold tracking-tight">Timeline & Log</h3>
            <div className="flex items-center text-slate-400 gap-1 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-sm">sort</span>
              <span className="text-[11px] font-bold uppercase tracking-wider">Ascending</span>
            </div>
          </div>
          <div className="px-5 space-y-0 relative">

            {/* Timeline Start */}
            <div className="relative pl-8 pb-8">
              <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-700" style={{backgroundImage: 'linear-gradient(to bottom, #cbd5e1 50%, transparent 50%)', backgroundSize: '2px 12px', backgroundRepeat: 'repeat-y'}}></div>
              <div className="absolute left-0 top-1.5 size-6 rounded-full bg-primary border-4 border-white dark:border-slate-900 z-10 flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[12px] text-white">play_arrow</span>
              </div>
              <div className="bg-gradient-to-br from-primary/5 to-transparent dark:from-primary/20 border border-primary/20 rounded-2xl p-4 shadow-sm group">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <h4 className="text-[13px] font-extrabold text-primary uppercase tracking-tight">Start of Period</h4>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                      Oct 01, 2023
                    </p>
                  </div>
                  <button className="size-8 flex items-center justify-center text-primary bg-white dark:bg-slate-800 rounded-full shadow-sm hover:bg-primary hover:text-white transition-all">
                    <span className="material-symbols-outlined text-base">edit</span>
                  </button>
                </div>
                <div className="flex justify-between items-end mt-3 pt-3 border-t border-primary/10">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Opening Balance</p>
                    <p className="text-lg font-extrabold text-slate-900 dark:text-white">₹5,00,000</p>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-md shadow-sm">5.00 Lakhs</p>
                </div>
              </div>
            </div>

            {/* Withdrawal */}
            <div className="relative pl-8 pb-8">
              <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-700" style={{backgroundImage: 'linear-gradient(to bottom, #cbd5e1 50%, transparent 50%)', backgroundSize: '2px 12px', backgroundRepeat: 'repeat-y'}}></div>
              <div className="absolute left-0 top-1.5 size-6 rounded-full bg-red-500 border-4 border-white dark:border-slate-900 z-10 flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[12px] text-white">remove</span>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 shadow-sm group hover:shadow-md transition-all">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="bg-red-50 p-1.5 rounded-lg">
                      <span className="material-symbols-outlined text-red-500 text-lg">north_east</span>
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-slate-900 dark:text-white leading-tight">Withdrawal</p>
                      <p className="text-[10px] text-slate-400 font-medium">Oct 15, 2023</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <span className="material-symbols-outlined text-lg">edit</span>
                    </button>
                    <button className="p-1.5 rounded-full text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-0.5">Amount</p>
                    <p className="text-base font-extrabold text-red-500">+₹3,25,000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Balance</p>
                    <p className="text-[13px] font-bold text-slate-700 dark:text-slate-300">₹8,25,000</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Repayment */}
            <div className="relative pl-8 pb-8">
              <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-700" style={{backgroundImage: 'linear-gradient(to bottom, #cbd5e1 50%, transparent 50%)', backgroundSize: '2px 12px', backgroundRepeat: 'repeat-y'}}></div>
              <div className="absolute left-0 top-1.5 size-6 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900 z-10 flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[12px] text-white">add</span>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 shadow-sm group hover:shadow-md transition-all">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="bg-emerald-50 p-1.5 rounded-lg">
                      <span className="material-symbols-outlined text-emerald-500 text-lg">south_west</span>
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-slate-900 dark:text-white leading-tight">Repayment</p>
                      <p className="text-[10px] text-slate-400 font-medium">Oct 25, 2023</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <span className="material-symbols-outlined text-lg">edit</span>
                    </button>
                    <button className="p-1.5 rounded-full text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-0.5">Amount</p>
                    <p className="text-base font-extrabold text-emerald-600">-₹6,15,000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Balance</p>
                    <p className="text-[13px] font-bold text-slate-700 dark:text-slate-300">₹2,10,000</p>
                  </div>
                </div>
              </div>
            </div>

            {/* End of Period */}
            <div className="relative pl-8">
              <div className="absolute left-0 top-1.5 size-6 rounded-full bg-slate-900 dark:bg-slate-200 border-4 border-white dark:border-slate-900 z-10 flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-[12px] text-white dark:text-slate-900">stop</span>
              </div>
              <div className="bg-slate-900 dark:bg-slate-100 rounded-2xl p-5 shadow-lg text-white dark:text-slate-900 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 dark:bg-black/5 rounded-full blur-2xl pointer-events-none"></div>
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div>
                    <h4 className="text-[13px] font-extrabold text-[#EBF2F9] dark:text-primary uppercase tracking-tight">End of Period</h4>
                    <p className="text-[11px] opacity-70 font-medium flex items-center gap-1 mt-0.5">
                      <span className="material-symbols-outlined text-[12px]">event_busy</span>
                      Mar 31, 2024
                    </p>
                  </div>
                  <div className="bg-emerald-500/20 dark:bg-emerald-500/10 p-1.5 rounded-full backdrop-blur-sm border border-emerald-500/30">
                    <span className="material-symbols-outlined text-emerald-400 dark:text-emerald-600 text-xl">verified</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-5 relative z-10">
                  <div className="pb-4 border-b border-white/10 dark:border-slate-300">
                    <p className="text-[10px] font-bold opacity-60 uppercase mb-1">Total Interest Accrued</p>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-black tracking-tight">₹16,585<span className="text-lg opacity-70">.61</span></p>
                      <span className="text-[9px] font-bold bg-white/10 dark:bg-black/10 px-2 py-0.5 rounded text-white dark:text-slate-900 border border-white/10 dark:border-black/5">ESTIMATED</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-bold opacity-60 uppercase mb-1">Final Balance</p>
                      <p className="text-xl font-extrabold tracking-tight">₹2,26,585.61</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold opacity-60 uppercase mb-1">Principal</p>
                      <p className="text-[13px] font-bold">₹2,10,000.00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 mx-5 p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 flex gap-3 items-start">
            <span className="material-symbols-outlined text-amber-500 text-xl mt-0.5">info</span>
            <div>
              <p className="text-[10px] font-bold text-amber-700 dark:text-amber-500 mb-1 uppercase tracking-widest">Interest Calculation Note</p>
              <p className="text-[12px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Calculations use the Indian Day Count convention. Interest is accrued daily on the closing balance and summarized for the 182-day period.
              </p>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 z-50 pb-safe">
        <div className="flex items-center justify-around h-16 px-2">
          <Link to="/" className="flex flex-col items-center justify-center w-16 gap-1 group">
            <span className="material-symbols-outlined text-slate-400 hover:text-primary text-2xl group-active:scale-90 transition-transform">home</span>
            <span className="text-[10px] font-bold text-slate-400 hover:text-primary">Home</span>
          </Link>
          <Link to="/upload" className="flex flex-col items-center justify-center w-16 gap-1 group">
            <span className="material-symbols-outlined text-slate-400 hover:text-primary text-2xl group-active:scale-90 transition-transform">balance</span>
            <span className="text-[10px] font-bold text-slate-400 hover:text-primary">Reconcile</span>
          </Link>
          <Link to="/report" className="flex flex-col items-center justify-center w-16 gap-1 group">
            <span className="material-symbols-outlined text-slate-400 hover:text-primary text-2xl group-active:scale-90 transition-transform">bar_chart</span>
            <span className="text-[10px] font-bold text-slate-400 hover:text-primary">Reports</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
