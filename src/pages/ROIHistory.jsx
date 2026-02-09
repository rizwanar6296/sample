import { Link, useNavigate } from 'react-router-dom'

export default function ROIHistory() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex justify-center">
      <div className="relative flex h-screen w-full max-w-[430px] flex-col bg-background-light dark:bg-background-dark overflow-hidden border-x border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="sticky top-0 z-10 flex items-center bg-white/90 dark:bg-background-dark/90 backdrop-blur-md p-4 pb-4 justify-between border-b border-slate-100 dark:border-slate-800">
          <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">ROI History</h2>
          <div className="flex w-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full size-10 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined">info</span>
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar pb-24 no-scrollbar">
          <div className="flex flex-col gap-6 p-4">
            <div className="flex flex-col gap-4">
              <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight px-1">Update Overdraft Rate</h3>
              <div className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">New ROI (%)</label>
                    <div className="relative">
                      <input className="w-full h-11 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-slate-900 dark:text-white font-semibold focus:ring-2 focus:ring-primary pl-3 pr-8 transition-all text-sm outline-none" placeholder="13.00" type="text"/>
                      <span className="absolute right-3 top-2.5 text-slate-400 font-bold text-sm">%</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Start Date</label>
                    <div className="relative">
                      <input className="w-full h-11 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-slate-900 dark:text-white font-semibold focus:ring-2 focus:ring-primary px-3 transition-all text-sm outline-none" placeholder="DD/MM/YYYY" type="text"/>
                      <span className="absolute right-3 top-2.5 text-slate-400 material-symbols-outlined text-lg">calendar_month</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg shadow-md shadow-primary/20 transition-all flex items-center justify-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-lg">add_circle</span>
                  Apply New Rate
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight">Historical Tiers</h3>
                <div className="flex items-center gap-1 text-primary text-[11px] font-bold uppercase tracking-wider cursor-pointer">
                  <span className="material-symbols-outlined text-sm">download</span>
                  Statement
                </div>
              </div>
              <div className="space-y-3">
                {/* Active Tier */}
                <div className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-between group">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-primary text-xl font-extrabold tracking-tight">12.50%</span>
                      <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold rounded-full uppercase">Active</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="material-symbols-outlined text-sm">event</span>
                      <span>01 Jan, 2024 — Present</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors">
                      <span className="material-symbols-outlined text-xl">edit_square</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors">
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                </div>

                {/* Past Tier 1 */}
                <div className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-between opacity-90">
                  <div className="flex flex-col gap-1">
                    <span className="text-slate-700 dark:text-slate-200 text-lg font-bold">11.75%</span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="material-symbols-outlined text-sm">history</span>
                      <span>15 Jun, 2023 — 31 Dec, 2023</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl">edit_square</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                </div>

                {/* Past Tier 2 */}
                <div className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-between opacity-80">
                  <div className="flex flex-col gap-1">
                    <span className="text-slate-700 dark:text-slate-200 text-lg font-bold">11.00%</span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="material-symbols-outlined text-sm">history</span>
                      <span>01 Jan, 2023 — 14 Jun, 2023</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl">edit_square</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                </div>

                 {/* Past Tier 3 */}
                 <div className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-between opacity-70">
                  <div className="flex flex-col gap-1">
                    <span className="text-slate-700 dark:text-slate-200 text-lg font-bold">10.50%</span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="material-symbols-outlined text-sm">history</span>
                      <span>10 Aug, 2022 — 31 Dec, 2022</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl">edit_square</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-primary/5 dark:bg-primary/10 p-4 rounded-xl border border-primary/10 flex gap-3 items-start">
              <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
              <div className="flex flex-col gap-1">
                <p className="text-slate-900 dark:text-slate-200 text-xs font-bold uppercase tracking-tight">Accurate Computation</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                  Rate changes are applied to daily closing balances. The system automatically adjusts overlapping segments to ensure precise interest calculation.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 ios-tab-bar grid grid-cols-3 items-center px-4 py-2 z-20">
          <Link to="/" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors py-1">
            <span className="material-symbols-outlined text-[24px]">home</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link to="/upload" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors py-1">
            <span className="material-symbols-outlined text-[24px]">balance</span>
            <span className="text-[10px] font-medium">Reconcile</span>
          </Link>
          <Link to="/report" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors py-1">
            <span className="material-symbols-outlined text-[24px]">description</span>
            <span className="text-[10px] font-medium">Reports</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
