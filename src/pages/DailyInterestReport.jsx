import { Link, useNavigate } from 'react-router-dom'

export default function DailyInterestReport() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[430px] mx-auto shadow-2xl pb-32">
      <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-center">
        <h1 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight tracking-tight text-center">OD Daily Interest Report</h1>
      </header>

      <main className="flex flex-col flex-1 pb-32">
        <section className="p-4 pt-2">
          <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-slate-800 p-3 shadow-sm border border-slate-200 dark:border-slate-700">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Report Period</p>
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-1 items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-900 px-3 py-3 border border-slate-200 dark:border-slate-700">
                <div className="flex flex-col items-start">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Start</span>
                  <span className="text-sm font-semibold">01 Oct 2023</span>
                </div>
                <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
              </div>
              <div className="text-slate-300 dark:text-slate-600">
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
              <div className="flex flex-1 items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-900 px-3 py-3 border border-slate-200 dark:border-slate-700">
                <div className="flex flex-col items-start">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">End</span>
                  <span className="text-sm font-semibold">31 Oct 2023</span>
                </div>
                <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
              </div>
            </div>
          </div>
        </section>

        <section className="p-4 container">
          <div className="relative overflow-hidden flex flex-col items-stretch justify-start rounded-2xl bg-primary p-6 text-white shadow-lg shadow-primary/30">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-10">
              <span className="material-symbols-outlined text-[160px]">account_balance</span>
            </div>
            <div className="relative z-10 flex flex-col gap-1">
              <p className="text-white/80 text-sm font-medium">Total Interest Accrued</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold tracking-tight">₹14,250.00</span>
              </div>
            </div>
            <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 pt-6 border-t border-white/20">
              <div className="flex flex-col gap-1">
                <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider">Avg Utilization</p>
                <p className="text-lg font-bold">₹15.00 Lakh</p>
                <div className="w-full h-1 bg-white/20 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-white w-3/4 rounded-full"></div>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider">OD Limit</p>
                <p className="text-lg font-bold">₹20.00 Lakh</p>
                <p className="text-[10px] font-medium text-white/60">Sanctioned Limit</p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col px-4 pt-2">
          <div className="flex items-center justify-between pb-4">
            <h3 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight">Interest Segments</h3>
            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">3 Changes</span>
          </div>
          <div className="flex flex-col gap-4">
            {/* Segment 1 */}
            <details className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm transition-all duration-200 open:ring-1 open:ring-primary">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                    <span className="material-symbols-outlined">account_balance_wallet</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">01 Oct - 10 Oct</p>
                    <p className="text-xs text-slate-500 font-medium leading-tight">10 Days • Bal: ₹18.00 L</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">₹5,178.08</p>
                  <span className="material-symbols-outlined text-slate-400 transition-transform group-open:rotate-180">expand_more</span>
                </div>
              </summary>
              <div className="px-4 pb-4 pt-0">
                <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-dashed border-slate-300 dark:border-slate-700">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Detailed Calculation (365 Days Base)</p>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Principal</span><span className="text-xs font-bold">₹18,00,000.00</span></div>
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Annual ROI</span><span className="text-xs font-bold">10.50% p.a.</span></div>
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Duration</span><span className="text-xs font-bold text-primary">10 Days</span></div>
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Day Count</span><span className="text-xs font-bold">Actual/365</span></div>
                  </div>
                  <div className="flex flex-col p-2 bg-primary/5 rounded border border-primary/10">
                    <span className="text-[10px] text-primary font-bold uppercase tracking-tight mb-1">Formula Applied</span>
                    <p className="text-[13px] font-mono font-medium text-primary leading-tight">
                        (₹18,00,000 × 10.5 × 10) / 36,500 = ₹5,178.08
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 px-1">
                    <span className="size-1.5 rounded-full bg-amber-500"></span>
                    <p className="text-[10px] text-slate-500">Transaction: RTGS Inward #9821</p>
                  </div>
                </div>
              </div>
            </details>

            {/* Segment 2 */}
            <details className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm transition-all duration-200 open:ring-1 open:ring-primary" open>
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    <span className="material-symbols-outlined">trending_up</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">11 Oct - 20 Oct</p>
                    <p className="text-xs text-slate-500 font-medium leading-tight">10 Days • Bal: ₹18.00 L</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">₹5,178.08</p>
                  <span className="material-symbols-outlined text-slate-400 transition-transform group-open:rotate-180">expand_more</span>
                </div>
              </summary>
              <div className="px-4 pb-4 pt-0">
                <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-dashed border-slate-300 dark:border-slate-700">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Detailed Calculation</p>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Principal</span><span className="text-xs font-bold">₹18,00,000.00</span></div>
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Annual ROI</span><span className="text-xs font-bold">10.50%</span></div>
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Duration</span><span className="text-xs font-bold text-primary">10 Days</span></div>
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Denominator</span><span className="text-xs font-bold">36,500</span></div>
                  </div>
                  <div className="flex flex-col p-2 bg-primary/5 rounded border border-primary/10">
                    <span className="text-[10px] text-primary font-bold uppercase tracking-tight mb-1">Formula Applied</span>
                    <p className="text-[13px] font-mono font-medium text-primary leading-tight">
                        (₹18,00,000 × 10.5 × 10) / 36,500 = ₹5,178.08
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 px-1">
                    <span className="size-1.5 rounded-full bg-blue-500"></span>
                    <p className="text-[10px] text-slate-500">Limit Utilization Change</p>
                  </div>
                </div>
              </div>
            </details>

            {/* Segment 3 */}
            <details className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm transition-all duration-200 open:ring-1 open:ring-primary">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">21 Oct - 31 Oct</p>
                    <p className="text-xs text-slate-500 font-medium leading-tight">11 Days • Bal: ₹12.00 L</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">₹3,797.26</p>
                  <span className="material-symbols-outlined text-slate-400 transition-transform group-open:rotate-180">expand_more</span>
                </div>
              </summary>
              <div className="px-4 pb-4 pt-0">
                <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-dashed border-slate-300 dark:border-slate-700">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Detailed Calculation</p>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Principal</span><span className="text-xs font-bold">₹12,00,000.00</span></div>
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Annual ROI</span><span className="text-xs font-bold">10.50%</span></div>
                    <div className="flex flex-col"><span className="text-[10px] text-slate-400">Duration</span><span className="text-xs font-bold text-primary">11 Days</span></div>
                  </div>
                  <div className="flex flex-col p-2 bg-primary/5 rounded border border-primary/10">
                    <span className="text-[10px] text-primary font-bold uppercase tracking-tight mb-1">Formula Applied</span>
                    <p className="text-[13px] font-mono font-medium text-primary leading-tight">
                        (₹12,00,000 × 10.5 × 11) / 36,500 = ₹3,797.26
                    </p>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </section>

        <section className="px-4 pb-4 mt-2">
          <div className="flex flex-col items-center justify-center rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-200 dark:border-slate-700 mb-4">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Statement Preview</p>
            <div className="relative w-32 h-40 bg-white border border-slate-200 shadow-md rounded mb-4 overflow-hidden flex flex-col group cursor-pointer transition-transform hover:scale-105">
              <div className="h-2 w-full bg-primary/80"></div>
              <div className="p-2 flex flex-col gap-1.5 opacity-40">
                <div className="h-2 w-16 bg-slate-300 rounded-sm"></div>
                <div className="h-1.5 w-full bg-slate-200 rounded-sm"></div>
                <div className="h-1.5 w-24 bg-slate-200 rounded-sm"></div>
                <div className="h-1.5 w-full bg-slate-200 rounded-sm mt-1"></div>
                <div className="h-1.5 w-full bg-slate-200 rounded-sm"></div>
                <div className="h-1.5 w-20 bg-slate-200 rounded-sm"></div>
                <div className="h-8 w-full bg-slate-100 rounded-sm mt-2 border border-slate-100"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-primary/5 group-hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined text-primary text-3xl">visibility</span>
              </div>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-white shadow-lg active:scale-95 transition-transform">
              <span className="material-symbols-outlined">visibility</span>
              <span>View Report Preview</span>
            </button>
          </div>
          <p className="text-center text-[10px] text-slate-400 uppercase font-bold tracking-widest">Calculated per RBI Guidelines (365 Days)</p>
        </section>
      </main>

      <nav className="fixed bottom-0 z-50 left-1/2 -translate-x-1/2 w-full max-w-[430px] flex items-center justify-between bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-4 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)]">
        <Link to="/" className="flex flex-col items-center gap-1 text-slate-400 group hover:text-primary transition-colors flex-1">
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">home</span>
          <span className="text-[10px] font-bold group-hover:text-primary transition-colors">Home</span>
        </Link>
        <Link to="/upload" className="flex flex-col items-center gap-1 text-slate-400 group hover:text-primary transition-colors flex-1">
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">fact_check</span>
          <span className="text-[10px] font-bold group-hover:text-primary transition-colors">Reconcile</span>
        </Link>
        <Link to="/report" className="flex flex-col items-center gap-1 text-primary group hover:text-primary transition-colors flex-1">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
          <span className="text-[10px] font-bold">Reports</span>
        </Link>
      </nav>
    </div>
  )
}
