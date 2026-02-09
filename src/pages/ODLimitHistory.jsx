import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function ODLimitHistory() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen max-w-[430px] mx-auto shadow-2xl relative overflow-x-hidden pb-40">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between p-4 max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined align-middle">arrow_back</span>
            </button>
            <h1 className="text-lg font-bold tracking-tight">OD Limit History</h1>
          </div>
          <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined align-middle">info</span>
          </button>
        </div>
      </header>
      <main className="max-w-md mx-auto">
        <section className="p-4">
          <div className="bg-primary rounded-2xl p-6 shadow-lg shadow-primary/20 text-white relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-blue-100 text-xs font-semibold uppercase tracking-wider opacity-90">Current Sanctioned Limit</p>
                <h2 className="text-3xl font-extrabold mt-1">₹10,00,000</h2>
                <p className="text-sm text-blue-100/80 mt-1">Ten Lakh Rupees Only</p>
              </div>
              <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-md">
                <span className="material-symbols-outlined text-white text-2xl">verified_user</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm bg-white/10 w-fit px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">
              <span className="material-symbols-outlined text-sm">calendar_today</span>
              <span>Effective since 01 Jan 2024</span>
            </div>
          </div>
        </section>
        <section className="px-4 py-2">
          <button onClick={() => setShowModal(true)} className="w-full flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-700 p-4 rounded-xl text-primary font-bold hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            <span className="material-symbols-outlined">add_circle</span>
            Add Historical OD Limit
          </button>
        </section>
        <section className="px-4 mt-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">timeline</span>
              Limit Progression
            </h3>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Chronological View</span>
          </div>
          <div className="relative ml-1">
            <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800"></div>

            {/* Timeline Item 1 */}
            <div className="relative pl-8 pb-10">
              <div className="absolute left-0 top-1 size-6 rounded-full bg-primary border-4 border-white dark:border-background-dark z-10"></div>
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative group">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg font-extrabold text-primary">₹10,00,000</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full uppercase">Active</span>
                    </div>
                    <p className="text-xs font-medium text-slate-500">01 Jan 2024 - Present</p>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative pl-8 pb-10">
              <div className="absolute left-0 top-1 size-6 rounded-full bg-slate-300 dark:bg-slate-700 border-4 border-white dark:border-background-dark z-10"></div>
              <div className="bg-white/70 dark:bg-slate-900/70 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg font-bold text-slate-700 dark:text-slate-300">₹5,00,000</span>
                    </div>
                    <p className="text-xs font-medium text-slate-500">15 Aug 2023 - 31 Dec 2023</p>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative pl-8">
              <div className="absolute left-0 top-1 size-6 rounded-full bg-slate-300 dark:bg-slate-700 border-4 border-white dark:border-background-dark z-10"></div>
              <div className="bg-white/70 dark:bg-slate-900/70 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg font-bold text-slate-700 dark:text-slate-300">₹2,00,000</span>
                    </div>
                    <p className="text-xs font-medium text-slate-500">01 Jan 2023 - 14 Aug 2023</p>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 bg-blue-50 dark:bg-primary/10 p-4 rounded-xl border border-blue-100 dark:border-primary/20 flex gap-3">
            <span className="material-symbols-outlined text-primary text-xl">info</span>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Newly added limits are automatically sorted into the timeline based on their effective dates. Editing entries will adjust adjacent period boundaries.
            </p>
          </div>
        </section>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-x-0 bottom-0 z-[60] p-0 max-w-[430px] mx-auto w-full">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setShowModal(false)}></div>
            <div className="relative bg-white dark:bg-slate-900 rounded-t-3xl border-t border-slate-200 dark:border-slate-800 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] p-6 space-y-6 animate-slide-up">
            <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-2"></div>
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold">Add New Limit</h3>
                <button className="text-slate-400 p-1" onClick={() => setShowModal(false)}>
                <span className="material-symbols-outlined">close</span>
                </button>
            </div>
            <div className="space-y-5">
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Limit Amount</label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <span className="text-primary font-bold text-xl">₹</span>
                    </div>
                    <input className="w-full pl-10 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary focus:bg-white dark:focus:bg-slate-900 rounded-2xl transition-all text-xl font-extrabold outline-none" placeholder="0.00" type="number" defaultValue="750000"/>
                </div>
                <p className="text-[10px] text-slate-400 text-right font-medium">Seven Lakh Fifty Thousand Rupees</p>
                </div>
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Effective From Date</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <span className="material-symbols-outlined text-slate-500">calendar_month</span>
                    </div>
                    <input className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary focus:bg-white dark:focus:bg-slate-900 rounded-2xl transition-all text-base font-bold outline-none cursor-pointer" type="date" defaultValue="2023-11-01"/>
                </div>
                </div>
            </div>
            <div className="flex gap-4 pt-2 pb-6">
                <button onClick={() => setShowModal(false)} className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold py-4 rounded-2xl transition-all active:scale-95">
                    Cancel
                </button>
                <button className="flex-[2] bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-primary/30">
                    Save Entry
                </button>
            </div>
            </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed bottom-0 inset-x-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pb-8 pt-4 z-50">
        <div className="max-w-[430px] mx-auto grid grid-cols-3 gap-2 px-6 relative">
          <Link to="/" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors group">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">home</span>
            <span className="text-[10px] font-bold">Home</span>
          </Link>
          <Link to="/upload" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors group">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">sync</span>
            <span className="text-[10px] font-bold">Reconcile</span>
          </Link>
          <Link to="/report" className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors group">
            <span className="material-symbols-outlined text-2xl font-fill group-hover:scale-110 transition-transform">bar_chart</span>
            <span className="text-[10px] font-bold">Reports</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
