import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function LedgerAll() {
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(true);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[430px] mx-auto shadow-2xl">
      <header className="sticky top-0 z-20 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between">
        <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight tracking-tight flex-1 text-center">Transaction Ledger</h1>
        <button className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined">add</span>
        </button>
      </header>

      <main className="flex flex-col flex-1 pb-24">
        <section className="p-4 pt-2 sticky top-[60px] z-10 bg-background-light dark:bg-background-dark">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">search</span>
              <input className="w-full rounded-xl bg-white dark:bg-slate-800 py-3 pl-10 pr-4 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-primary shadow-sm outline-none" placeholder="Search transactions..." type="text"/>
            </div>
            <button onClick={() => setShowFilters(true)} className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white dark:bg-slate-800 px-4 py-2 border border-slate-200 dark:border-slate-700 shadow-sm active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">filter_list</span>
            </button>
          </div>
        </section>

        <section className="flex flex-col px-4 gap-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">October 2023</h3>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">End Bal: ₹2,26,585.61</span>
          </div>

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

          <div className="flex items-center justify-between px-1 mt-2">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">September 2023</h3>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">End Bal: ₹1,90,340.11</span>
          </div>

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
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] flex items-center justify-around bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-2 pb-6 z-50">
        <Link to="/" className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link to="/report" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">analytics</span>
          <span className="text-[10px] font-bold">Reports</span>
        </Link>
        <Link to="/calculator" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">calculate</span>
          <span className="text-[10px] font-bold">Tools</span>
        </Link>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </nav>

      {showFilters && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm px-0 sm:px-4">
          <div className="w-full max-w-[430px] bg-white dark:bg-slate-900 rounded-t-[32px] sm:rounded-b-[32px] sm:mb-6 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden transform transition-all animate-in slide-in-from-bottom-24 duration-300">
            <div className="flex flex-col shrink-0 px-6 pt-4 pb-2">
              <div className="mx-auto h-1.5 w-12 rounded-full bg-slate-200 dark:bg-slate-700 mb-6"></div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Filter Transactions</h2>
                <button onClick={() => setShowFilters(false)} className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 pt-2 space-y-8 no-scrollbar">
              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Transaction Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="cursor-pointer relative group">
                    <input defaultChecked className="peer sr-only" name="tx_type" type="radio"/>
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary peer-checked:shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">list_alt</span>
                      All
                    </div>
                  </label>
                   <label className="cursor-pointer relative group">
                    <input className="peer sr-only" name="tx_type" type="radio"/>
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary peer-checked:shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">arrow_upward</span>
                      Withdrawal
                    </div>
                  </label>
                   <label className="cursor-pointer relative group">
                    <input className="peer sr-only" name="tx_type" type="radio"/>
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary peer-checked:shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">arrow_downward</span>
                      Deposit
                    </div>
                  </label>
                   <label className="cursor-pointer relative group">
                    <input className="peer sr-only" name="tx_type" type="radio"/>
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary peer-checked:shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">percent</span>
                      Interest
                    </div>
                  </label>
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Date Range</label>
                <div className="flex flex-wrap gap-2">
                  <label className="cursor-pointer">
                    <input defaultChecked className="peer sr-only" name="date_range" type="radio"/>
                    <span className="inline-block rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-all peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white">
                        This Month
                    </span>
                  </label>
                  <label className="cursor-pointer">
                    <input className="peer sr-only" name="date_range" type="radio"/>
                    <span className="inline-block rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-all peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white">
                        Last Month
                    </span>
                  </label>
                   <label className="cursor-pointer">
                    <input className="peer sr-only" name="date_range" type="radio"/>
                    <span className="inline-block rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-all peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white">
                        FY 2023-24
                    </span>
                  </label>
                   <label className="cursor-pointer">
                    <input className="peer sr-only" name="date_range" type="radio"/>
                    <span className="inline-block rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-all peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white">
                        Custom...
                    </span>
                  </label>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Amount Range</label>
                    <span className="text-xs font-semibold text-primary">₹0 - ₹5,00,000</span>
                </div>
                <div className="relative py-2">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full -translate-y-1/2"></div>
                    <div className="absolute top-1/2 left-0 w-2/3 h-1 bg-primary rounded-full -translate-y-1/2"></div>
                    <div className="absolute top-1/2 left-0 w-4 h-4 bg-white border-2 border-primary rounded-full shadow-md -translate-y-1/2 -translate-x-1/2 cursor-pointer"></div>
                    <div className="absolute top-1/2 left-2/3 w-4 h-4 bg-white border-2 border-primary rounded-full shadow-md -translate-y-1/2 -translate-x-1/2 cursor-pointer"></div>
                </div>
                <div className="flex gap-4">
                    <div className="relative w-full">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">Min</span>
                        <input className="w-full rounded-lg bg-slate-50 dark:bg-slate-800 py-2 pl-10 pr-3 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-primary text-right outline-none" type="text" defaultValue="₹ 0"/>
                    </div>
                    <div className="relative w-full">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">Max</span>
                        <input className="w-full rounded-lg bg-slate-50 dark:bg-slate-800 py-2 pl-10 pr-3 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-primary text-right outline-none" type="text" defaultValue="₹ 5,00,000"/>
                    </div>
                </div>
              </div>
            </div>
            <div className="shrink-0 p-6 pt-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 pb-10 sm:pb-6">
                <div className="flex gap-4">
                    <button onClick={() => setShowFilters(false)} className="flex-1 rounded-xl py-3.5 text-sm font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        Reset
                    </button>
                    <button onClick={() => setShowFilters(false)} className="flex-[2] rounded-xl bg-primary py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                        Apply Filters
                        <span className="material-symbols-outlined text-[18px]">check</span>
                    </button>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
