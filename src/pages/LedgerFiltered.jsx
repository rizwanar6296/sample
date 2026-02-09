import { Link, useNavigate } from 'react-router-dom'

export default function LedgerFiltered() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[430px] mx-auto shadow-2xl pb-32">
      <header className="sticky top-0 z-20 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between">
        <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight tracking-tight flex-1 text-center">Transaction Ledger</h1>
        <div className="size-10 shrink-0"></div>
      </header>

      <main className="flex flex-col flex-1 relative">
        <section className="p-4 pt-2 sticky top-[60px] z-10 bg-background-light dark:bg-background-dark">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">search</span>
              <input className="w-full rounded-xl bg-white dark:bg-slate-800 py-3 pl-10 pr-4 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-primary shadow-sm outline-none" placeholder="Search transactions..." type="text"/>
            </div>
          </div>
        </section>

        <section className="flex flex-col px-4 gap-3">
            {/* October 2023 */}
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">October 2023</h3>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">End Bal: ₹2,26,585.61</span>
          </div>

          {/* Item 1 */}
          <div className="group relative flex w-full flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 text-left shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md active:scale-[0.98]">
            <div className="flex items-start justify-between w-full">
              <div className="flex items-start gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 shrink-0">
                  <span className="material-symbols-outlined">arrow_upward</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-base font-bold text-slate-900 dark:text-white leading-tight">Withdrawal</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">25 Oct • ATM-4021</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-base font-extrabold text-slate-900 dark:text-white">- ₹15,000</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide">Bal: ₹2,26,585.61</p>
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div className="group relative flex w-full flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 text-left shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md active:scale-[0.98]">
            <div className="flex items-start justify-between w-full">
              <div className="flex items-start gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 shrink-0">
                  <span className="material-symbols-outlined">arrow_downward</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-base font-bold text-slate-900 dark:text-white leading-tight">Deposit</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">20 Oct • UPI Transfer (PhonePe)</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">+ ₹50,000</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide">Bal: ₹2,41,585.61</p>
              </div>
            </div>
          </div>

           {/* Item 3 */}
           <div className="group relative flex w-full flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 text-left shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md active:scale-[0.98]">
            <div className="flex items-start justify-between w-full">
              <div className="flex items-start gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 shrink-0">
                  <span className="material-symbols-outlined">arrow_upward</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-base font-bold text-slate-900 dark:text-white leading-tight">Interest Applied</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">15 Oct • Monthly Interest</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-base font-extrabold text-slate-900 dark:text-white">- ₹1,245.50</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide">Bal: ₹1,91,585.61</p>
              </div>
            </div>
          </div>

          {/* September 2023 */}
          <div className="flex items-center justify-between px-1 mt-2">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">September 2023</h3>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">End Bal: ₹1,90,340.11</span>
          </div>

           {/* Item 4 */}
           <div className="group relative flex w-full flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 text-left shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md active:scale-[0.98]">
            <div className="flex items-start justify-between w-full">
              <div className="flex items-start gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 shrink-0">
                  <span className="material-symbols-outlined">arrow_downward</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-base font-bold text-slate-900 dark:text-white leading-tight">Deposit</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">28 Sep • IMPS / Ref:998273</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">+ ₹1,00,000</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide">Bal: ₹1,90,340.11</p>
              </div>
            </div>
          </div>

           {/* Item 5 */}
           <div className="group relative flex w-full flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 text-left shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md active:scale-[0.98]">
            <div className="flex items-start justify-between w-full">
              <div className="flex items-start gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 shrink-0">
                  <span className="material-symbols-outlined">arrow_upward</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-base font-bold text-slate-900 dark:text-white leading-tight">Withdrawal</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">10 Sep • Check #0012</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-base font-extrabold text-slate-900 dark:text-white">- ₹25,000</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide">Bal: ₹2,90,340.11</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center p-4">
            <p className="text-xs text-slate-400 font-medium">End of list</p>
          </div>
        </section>

        {/* FAB */}
        <button className="fixed bottom-24 right-4 z-40 flex items-center justify-center size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary/90 active:scale-95 transition-all">
          <span className="material-symbols-outlined text-[28px]">tune</span>
        </button>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] flex justify-around items-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-4 z-50">
        <Link to="/" className="flex flex-col items-center gap-1 text-primary w-20">
          <span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link to="/upload" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors w-20">
          <span className="material-symbols-outlined text-[26px]">fact_check</span>
          <span className="text-[10px] font-bold">Reconcile</span>
        </Link>
        <Link to="/report" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors w-20">
          <span className="material-symbols-outlined text-[26px]">analytics</span>
          <span className="text-[10px] font-bold">Reports</span>
        </Link>
      </nav>
    </div>
  )
}
