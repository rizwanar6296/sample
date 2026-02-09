import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ReconcilerUpload from './pages/ReconcilerUpload'
import ODLimitHistory from './pages/ODLimitHistory'
import ROIHistory from './pages/ROIHistory'
import LedgerFiltered from './pages/LedgerFiltered'
import LedgerAll from './pages/LedgerAll'
import ODCalculator from './pages/ODCalculator'
import InterestStatement from './pages/InterestStatement'
import InterestAudit from './pages/InterestAudit'
import DailyInterestReport from './pages/DailyInterestReport'

function Layout({ children }) {
  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 hidden md:flex flex-col gap-2 overflow-y-auto">
        <h2 className="text-xl font-bold text-primary mb-4">Reconciler App</h2>
        <nav className="flex flex-col gap-2 text-sm">
          <Link to="/" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">Home (Screen 10)</Link>
          <Link to="/upload" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">Reconciler Upload (Screen 1)</Link>
          <Link to="/od-history" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">OD Limit History (Screen 2)</Link>
          <Link to="/roi-history" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">ROI History (Screen 5)</Link>
          <Link to="/ledger-filtered" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">Ledger Filtered (Screen 4)</Link>
          <Link to="/ledger-all" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">Ledger All (Screen 6)</Link>
          <Link to="/calculator" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">OD Calculator (Screen 7)</Link>
          <Link to="/statement" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">Interest Statement (Screen 3)</Link>
          <Link to="/audit" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">Interest Audit (Screen 8)</Link>
          <Link to="/report" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium">Daily Interest Report (Screen 9)</Link>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto relative w-full">
        {children}
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<ReconcilerUpload />} />
          <Route path="/od-history" element={<ODLimitHistory />} />
          <Route path="/roi-history" element={<ROIHistory />} />
          <Route path="/ledger-filtered" element={<LedgerFiltered />} />
          <Route path="/ledger-all" element={<LedgerAll />} />
          <Route path="/calculator" element={<ODCalculator />} />
          <Route path="/statement" element={<InterestStatement />} />
          <Route path="/audit" element={<InterestAudit />} />
          <Route path="/report" element={<DailyInterestReport />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
