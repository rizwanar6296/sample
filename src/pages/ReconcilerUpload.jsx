import { Link } from 'react-router-dom'

export default function ReconcilerUpload() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[430px] mx-auto shadow-2xl pb-28">
      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between">
        <div className="size-10"></div>
        <h1 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight tracking-tight flex-1 text-center">Statement Reconciler</h1>
        <button className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined">history</span>
        </button>
      </header>

      <main className="flex flex-col flex-1 px-4 py-4 gap-6">
        {/* Upload Section */}
        <section className="bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-primary/40 dark:border-primary/30 p-6 flex flex-col items-center justify-center text-center gap-3 shadow-sm hover:border-primary transition-colors cursor-pointer group">
          <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <span className="material-symbols-outlined text-primary text-[28px]">upload_file</span>
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Upload Bank Statements</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Supports multiple PDF & CSV files</p>
          </div>
          <button className="mt-2 text-xs font-bold text-primary bg-primary/5 px-4 py-2 rounded-full hover:bg-primary/10 transition-colors">
            Browse Files
          </button>
        </section>

        {/* Files Processing */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Files Processing</h2>
            <div className="flex items-center gap-2">
              <input defaultChecked className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary/20 accent-primary" id="select-all" type="checkbox"/>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer" htmlFor="select-all">Select All</label>
            </div>
          </div>
          <div className="space-y-3">
            {/* File 1 */}
            <div className="group relative flex flex-col bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-primary dark:border-primary/50 ring-1 ring-primary/20 transition-all hover:shadow-md active:scale-[0.99] overflow-hidden">
              <div className="flex items-center justify-between p-3 cursor-pointer relative z-10">
                <div className="flex items-center gap-3 flex-1">
                  <div className="relative z-20" onClick={(e) => e.stopPropagation()}>
                    <input defaultChecked className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer accent-primary" type="checkbox"/>
                  </div>
                  <div className="size-10 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">Oct_2023.pdf</p>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] text-slate-400">1.2 MB</p>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-green-600 dark:text-green-400">
                        <span className="material-symbols-outlined text-[12px]">check_circle</span>
                        Processed
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-2">
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all text-[20px]">chevron_right</span>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700/30 px-3 py-1.5 border-t border-slate-100 dark:border-slate-700 flex justify-end">
                <span className="text-[10px] font-medium text-slate-400 group-hover:text-primary transition-colors">Tap to view details</span>
              </div>
            </div>
            {/* File 2 */}
            <div className="group relative flex flex-col bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-all hover:shadow-md hover:border-primary/50 active:scale-[0.99] overflow-hidden">
              <div className="flex items-center justify-between p-3 cursor-pointer relative z-10">
                <div className="flex items-center gap-3 flex-1">
                  <div className="relative z-20" onClick={(e) => e.stopPropagation()}>
                    <input defaultChecked className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer accent-primary" type="checkbox"/>
                  </div>
                  <div className="size-10 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">Nov_2023.pdf</p>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] text-slate-400">0.9 MB</p>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] font-semibold text-primary animate-pulse">Extracting...</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-2">
                  <div className="size-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all text-[20px]">chevron_right</span>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700/30 px-3 py-1.5 border-t border-slate-100 dark:border-slate-700 flex justify-end">
                <span className="text-[10px] font-medium text-slate-400 group-hover:text-primary transition-colors">Tap to view details</span>
              </div>
            </div>
          </div>
        </section>

        {/* Total Data Extracted */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Data Extracted</h2>
            <span className="text-xs font-semibold text-primary bg-primary/10 dark:bg-primary/20 px-3 py-1 rounded-full border border-primary/20 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">visibility</span>
              Viewing: 2 Selected Files
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                <span className="text-xs font-bold uppercase">Withdrawals</span>
              </div>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white">₹ 8,12,450</p>
              <p className="text-[10px] text-slate-400 font-medium">24 Transactions</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                <span className="text-xs font-bold uppercase">Repayments</span>
              </div>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white">₹ 6,40,000</p>
              <p className="text-[10px] text-slate-400 font-medium">9 Transactions</p>
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">percent</span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Total Charged Interest</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Aggregate Total</p>
              </div>
            </div>
            <p className="text-xl font-extrabold text-slate-900 dark:text-white">₹ 28,150.00</p>
          </div>
        </section>

        {/* Interest Reconciliation */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Interest Reconciliation</h2>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-900/50 px-5 py-3 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Oct - Nov 2023 Period</span>
              <div className="flex items-center gap-1 text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide">
                <span className="material-symbols-outlined text-[14px]">warning</span>
                Mismatch Found
              </div>
            </div>
            <div className="p-5 grid grid-cols-2 gap-6 relative">
              <div className="absolute top-4 bottom-4 left-1/2 w-px bg-slate-100 dark:bg-slate-700"></div>
              <div className="flex flex-col items-center text-center">
                <span className="text-xs font-medium text-slate-400 mb-1">Statement</span>
                <span className="text-lg font-bold text-slate-900 dark:text-white">₹ 28,150.00</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <span className="text-xs font-medium text-slate-400 mb-1">App Calculated</span>
                <span className="text-lg font-bold text-primary">₹ 27,939.05</span>
              </div>
            </div>
            <div className="px-5 pb-5">
              <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-3 flex items-center justify-between border border-red-100 dark:border-red-900/30">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-red-500 text-[20px]">trending_up</span>
                  <span className="text-sm font-bold text-red-700 dark:text-red-300">Overcharge Detected</span>
                </div>
                <span className="text-base font-extrabold text-red-600 dark:text-red-400">- ₹ 210.95</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 text-center leading-relaxed">
                The bank has charged <span className="font-bold text-slate-600 dark:text-slate-300">₹ 210.95</span> more than the calculated interest based on the selected statements.
              </p>
            </div>
          </div>
        </section>

        {/* Sync Button */}
        <section className="mt-2">
          <button className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
            <span className="material-symbols-outlined">sync_alt</span>
            Sync Extracted Transactions
          </button>
          <p className="text-[10px] text-center text-slate-400 mt-3">
            This will update your ledger with the extracted withdrawals and repayments.
          </p>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] flex items-center justify-around bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-2 pb-6 z-50">
        <Link to="/" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link to="/upload" className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>find_in_page</span>
          <span className="text-[10px] font-bold">Reconcile</span>
        </Link>
        <Link to="/report" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">analytics</span>
          <span className="text-[10px] font-bold">Reports</span>
        </Link>
      </nav>
    </div>
  )
}
