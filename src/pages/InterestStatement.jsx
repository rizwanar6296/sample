import { Link, useNavigate } from 'react-router-dom'

export default function InterestStatement() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[430px] mx-auto shadow-2xl pb-28">
      <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 dark:text-slate-300">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-[#0d141b] dark:text-white text-lg font-extrabold leading-tight tracking-tight text-center">Interest Statement</h1>
        <button className="p-2 -mr-2 text-primary">
          <span className="material-symbols-outlined">share</span>
        </button>
      </header>

      <main className="flex flex-col flex-1 px-4 pt-2">
        <div className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 p-4 rounded-sm shadow-lg border border-slate-200 dark:border-slate-700 min-h-[500px] flex flex-col relative">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100 dark:border-slate-700">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Statement Period</span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">01 Oct 23 - 31 Oct 23</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Days</span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">31 Days</span>
            </div>
          </div>
          <div className="mb-2">
            <table className="w-full text-right text-[10px] border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 font-bold uppercase sticky top-0 z-10">
                  <th className="py-2 pl-2 text-left w-[20%] rounded-l">Date</th>
                  <th className="py-2 px-1 text-left w-[30%]">Activity</th>
                  <th className="py-2 px-1 w-[25%]">Amount</th>
                  <th className="py-2 pr-2 w-[25%] rounded-r">Run. Bal.</th>
                </tr>
              </thead>
              <tbody className="font-medium text-xs relative">
                {/* Row 1 */}
                <tr className="relative z-10">
                  <td className="py-3 pl-2 text-left text-slate-500 font-bold">01 Oct</td>
                  <td className="py-3 px-1 text-left font-bold text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                      Opening Balance
                    </div>
                  </td>
                  <td className="py-3 px-1 text-slate-400">-</td>
                  <td className="py-3 pr-2 font-bold">₹5,00,000</td>
                </tr>
                {/* Nested Detail 1 */}
                <tr className="relative">
                  <td className="p-0" colSpan="4">
                    <div className="relative pl-6 py-1">
                      <div className="absolute left-[13px] top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-600"></div>
                      <div className="ml-2 bg-slate-50 dark:bg-slate-700/40 rounded-lg p-2 border border-slate-100 dark:border-slate-600/50 flex items-center justify-between gap-2 shadow-sm">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400" title="Duration">
                              <span className="material-symbols-outlined text-[14px]">schedule</span>
                              <span className="text-[10px] font-semibold">14 Days</span>
                            </div>
                            <div className="h-3 w-px bg-slate-300 dark:bg-slate-600"></div>
                            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                              <span className="material-symbols-outlined text-[14px]">account_balance_wallet</span>
                              <span className="text-[10px]">On ₹5.0L</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-[9px] font-bold text-primary/70">
                            <span className="material-symbols-outlined text-[11px]">verified_user</span>
                            <span>Limit: ₹20,00,000</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Interest</div>
                          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">₹2,301.37</div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>

                {/* Limit Upgrade */}
                <tr className="relative z-10">
                  <td className="py-2" colSpan="4">
                    <div className="mx-2 bg-primary/5 dark:bg-primary/10 border-y border-primary/10 py-1.5 flex items-center justify-center gap-2 rounded">
                      <span className="material-symbols-outlined text-[14px] text-primary">trending_up</span>
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-primary">Oct 15: Limit Upgraded to ₹25.00 Lakh</span>
                    </div>
                  </td>
                </tr>

                {/* Row 2 */}
                <tr className="relative z-10">
                  <td className="py-3 pl-2 text-left text-slate-500 font-bold">15 Oct</td>
                  <td className="py-3 px-1 text-left text-rose-600 font-bold">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                      Withdrawal
                    </div>
                  </td>
                  <td className="py-3 px-1 text-rose-600 font-bold">₹13,00,000</td>
                  <td className="py-3 pr-2 font-bold">₹18,00,000</td>
                </tr>
                {/* Nested Detail 2 */}
                <tr className="relative">
                  <td className="p-0" colSpan="4">
                    <div className="relative pl-6 py-1">
                      <div className="absolute left-[13px] top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-600"></div>
                      <div className="ml-2 bg-slate-50 dark:bg-slate-700/40 rounded-lg p-2 border border-slate-100 dark:border-slate-600/50 flex items-center justify-between gap-2 shadow-sm">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400" title="Duration">
                              <span className="material-symbols-outlined text-[14px]">schedule</span>
                              <span className="text-[10px] font-semibold">5 Days</span>
                            </div>
                            <div className="h-3 w-px bg-slate-300 dark:bg-slate-600"></div>
                            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                              <span className="material-symbols-outlined text-[14px]">account_balance_wallet</span>
                              <span className="text-[10px]">On ₹18.0L</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-[9px] font-bold text-primary/70">
                            <span className="material-symbols-outlined text-[11px]">verified_user</span>
                            <span>Limit: ₹25,00,000</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Interest</div>
                          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">₹2,958.90</div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>

                {/* Row 3 */}
                <tr className="relative z-10">
                  <td className="py-3 pl-2 text-left text-slate-500 font-bold">20 Oct</td>
                  <td className="py-3 px-1 text-left text-emerald-600 font-bold">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      Repayment
                    </div>
                  </td>
                  <td className="py-3 px-1 text-emerald-600 font-bold">₹3,00,000</td>
                  <td className="py-3 pr-2 font-bold">₹15,00,000</td>
                </tr>
                {/* Nested Detail 3 */}
                <tr className="relative">
                  <td className="p-0" colSpan="4">
                    <div className="relative pl-6 py-1">
                      <div className="absolute left-[13px] top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-600"></div>
                      <div className="ml-2 bg-slate-50 dark:bg-slate-700/40 rounded-lg p-2 border border-slate-100 dark:border-slate-600/50 flex items-center justify-between gap-2 shadow-sm">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400" title="Duration">
                              <span className="material-symbols-outlined text-[14px]">schedule</span>
                              <span className="text-[10px] font-semibold">11 Days</span>
                            </div>
                            <div className="h-3 w-px bg-slate-300 dark:bg-slate-600"></div>
                            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                              <span className="material-symbols-outlined text-[14px]">account_balance_wallet</span>
                              <span className="text-[10px]">On ₹15.0L</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-[9px] font-bold text-primary/70">
                            <span className="material-symbols-outlined text-[11px]">verified_user</span>
                            <span>Limit: ₹25,00,000</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Interest</div>
                          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">₹5,424.65</div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>

                {/* Statement End */}
                <tr className="relative z-10 border-t border-slate-100 dark:border-slate-700">
                  <td className="py-3 pl-2 text-left text-slate-500 font-bold">31 Oct</td>
                  <td className="py-3 px-1 text-left font-bold text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                      Statement End
                    </div>
                  </td>
                  <td className="py-3 px-1 text-slate-400">-</td>
                  <td className="py-3 pr-2 font-bold">₹15,00,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-auto">
            <div className="mb-4 pt-4 border-t border-slate-100 dark:border-slate-700">
              <p className="text-[10px] leading-relaxed text-slate-400 text-center">
                Interest is calculated daily on the utilization amount using the simple interest method.
              </p>
            </div>
            <div className="flex items-end justify-between pt-2">
              <div className="flex flex-col gap-1">
                <div className="border-2 border-slate-300 dark:border-slate-600 rounded px-2 py-1 rotate-[-5deg] inline-block opacity-70">
                  <p className="text-[8px] font-bold uppercase text-slate-400 text-center leading-tight">System<br/>Generated</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-1 w-24">
                <div className="h-8 w-full border-b border-dashed border-slate-400 dark:border-slate-500"></div>
                <p className="text-[8px] text-slate-400 uppercase font-medium">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3">
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary border border-transparent text-white py-4 font-bold shadow-sm active:scale-95 transition-transform hover:bg-primary/90">
            <span className="material-symbols-outlined text-white">download</span>
            <span>Download PDF Statement</span>
          </button>
        </div>
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] flex items-center justify-around bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pb-6 pt-3 z-20">
        <Link to="/" className="flex flex-col items-center gap-1 text-slate-400 group flex-1">
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">home</span>
          <span className="text-[10px] font-bold group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">Home</span>
        </Link>
        <Link to="/upload" className="flex flex-col items-center gap-1 text-slate-400 group flex-1">
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">sync_alt</span>
          <span className="text-[10px] font-bold group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">Reconcile</span>
        </Link>
        <Link to="/report" className="flex flex-col items-center gap-1 text-primary flex-1">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
          <span className="text-[10px] font-bold">Reports</span>
        </Link>
      </nav>
    </div>
  )
}
