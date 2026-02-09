import { Link, useNavigate } from 'react-router-dom'

export default function InterestAudit() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[430px] mx-auto shadow-2xl pb-24">
      <header className="sticky top-0 z-20 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-slate-200 dark:border-slate-800">
        <div className="flex-1 text-center pl-0">
          <h1 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight tracking-tight text-left">Interest Audit</h1>
        </div>
        <button className="flex items-center gap-1 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold px-3 py-1.5 rounded-full transition-colors">
          <span className="material-symbols-outlined text-[16px]">upload_file</span>
          Upload New
        </button>
      </header>

      <main className="flex flex-col flex-1 pb-24 overflow-y-auto no-scrollbar">
        <section className="p-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl p-4 flex gap-3">
            <span className="material-symbols-outlined text-primary shrink-0 mt-0.5">info</span>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Independent Calculation</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                We use your extracted withdrawals & repayments to run a 365-day daily interest calculation, independent of the bank's reported figures.
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 mb-6">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Interest Variance</h3>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
            <div className="grid grid-cols-12 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700 py-3 px-3 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              <div className="col-span-3">Period</div>
              <div className="col-span-3 text-right">Bank Interest</div>
              <div className="col-span-3 text-right">App Calc</div>
              <div className="col-span-3 text-right">Gap</div>
            </div>

            {/* Row 1 */}
            <div className="grid grid-cols-12 py-4 px-3 border-b border-slate-100 dark:border-slate-700 items-center hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <div className="col-span-3">
                <p className="text-sm font-bold text-slate-800 dark:text-white">Oct '23</p>
                <p className="text-[10px] text-slate-400">31 Days</p>
              </div>
              <div className="col-span-3 text-right">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">₹1,245</p>
              </div>
              <div className="col-span-3 text-right">
                <p className="text-sm font-semibold text-primary">₹1,190</p>
              </div>
              <div className="col-span-3 text-right flex justify-end">
                <span className="inline-flex items-center gap-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-1 rounded-md text-xs font-bold border border-red-100 dark:border-red-900/50">
                  +₹55
                  <span className="material-symbols-outlined text-[12px]">warning</span>
                </span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-12 py-4 px-3 border-b border-slate-100 dark:border-slate-700 items-center hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <div className="col-span-3">
                <p className="text-sm font-bold text-slate-800 dark:text-white">Sep '23</p>
                <p className="text-[10px] text-slate-400">30 Days</p>
              </div>
              <div className="col-span-3 text-right">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">₹980</p>
              </div>
              <div className="col-span-3 text-right">
                <p className="text-sm font-semibold text-primary">₹980</p>
              </div>
              <div className="col-span-3 text-right flex justify-end">
                <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded-md text-xs font-bold border border-emerald-100 dark:border-emerald-900/50">
                  ₹0
                  <span className="material-symbols-outlined text-[12px]">check_circle</span>
                </span>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-12 py-4 px-3 items-center hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <div className="col-span-3">
                <p className="text-sm font-bold text-slate-800 dark:text-white">Aug '23</p>
                <p className="text-[10px] text-slate-400">31 Days</p>
              </div>
              <div className="col-span-3 text-right">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">₹1,500</p>
              </div>
              <div className="col-span-3 text-right">
                <p className="text-sm font-semibold text-primary">₹1,480</p>
              </div>
              <div className="col-span-3 text-right flex justify-end">
                <span className="inline-flex items-center gap-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-1 rounded-md text-xs font-bold border border-red-100 dark:border-red-900/50">
                  +₹20
                  <span className="material-symbols-outlined text-[12px]">warning</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col px-4 gap-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Extracted Transactions</h3>
            <button className="text-xs font-bold text-primary hover:text-blue-700 transition-colors">View PDF</button>
          </div>
          <div className="space-y-3">
            {/* Tx 1 */}
            <div className="group relative flex w-full items-center justify-between rounded-xl bg-white dark:bg-slate-800 p-3 px-4 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className="flex size-8 mt-1 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300 shrink-0">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold text-slate-400 uppercase">Oct 25, 2023</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight mt-0.5">ATM Withdrawal - HDFC</p>
                </div>
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">- ₹15,000</p>
            </div>

            {/* Tx 2 */}
            <div className="group relative flex w-full items-center justify-between rounded-xl bg-white dark:bg-slate-800 p-3 px-4 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className="flex size-8 mt-1 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300 shrink-0">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold text-slate-400 uppercase">Oct 20, 2023</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight mt-0.5">UPI Credit - PhonePe</p>
                </div>
              </div>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">+ ₹50,000</p>
            </div>

            {/* Tx 3 */}
            <div className="group relative flex w-full items-center justify-between rounded-xl bg-white dark:bg-slate-800 p-3 px-4 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className="flex size-8 mt-1 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300 shrink-0">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold text-slate-400 uppercase">Oct 15, 2023</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight mt-0.5">Interest Debit</p>
                </div>
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">- ₹1,245.50</p>
            </div>

            {/* Tx 4 */}
            <div className="group relative flex w-full items-center justify-between rounded-xl bg-white dark:bg-slate-800 p-3 px-4 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className="flex size-8 mt-1 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300 shrink-0">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold text-slate-400 uppercase">Sep 28, 2023</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight mt-0.5">IMPS Transfer In</p>
                </div>
              </div>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">+ ₹1,00,000</p>
            </div>
          </div>
          <div className="flex justify-center p-4">
            <button className="text-sm font-bold text-primary hover:underline">View All Extracted Data</button>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] flex items-center justify-around bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-2 py-2 pb-6 z-50">
        <Link to="/" className="flex flex-1 flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors py-1 group">
          <span className="material-symbols-outlined group-hover:scale-110 transition-transform">home</span>
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link to="/upload" className="flex flex-1 flex-col items-center gap-1 text-primary transition-colors py-1 relative">
          <span className="absolute -top-3 w-12 h-0.5 bg-primary rounded-b-full shadow-[0_0_10px_rgba(0,82,155,0.5)]"></span>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>fact_check</span>
          <span className="text-[10px] font-bold">Reconcile</span>
        </Link>
        <Link to="/report" className="flex flex-1 flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors py-1 group">
          <span className="material-symbols-outlined group-hover:scale-110 transition-transform">analytics</span>
          <span className="text-[10px] font-bold">Reports</span>
        </Link>
      </nav>
    </div>
  )
}
