import { mockProjects } from '../data/mockData'
import { FileBarChart2, Download, TrendingUp, TrendingDown, Minus } from 'lucide-react'

const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export default function Reports() {
  const totalPlanned = mockProjects.reduce((s, p) => s + p.plannedBudget, 0)
  const totalBalance = mockProjects.reduce((s, p) => s + p.balanceOnAccount, 0)
  const totalRequired = mockProjects.reduce((s, p) => s + p.reportingPeriod.requiredBudget, 0)
  const totalUsed = mockProjects.reduce((s, p) => s + p.reportingPeriod.usedBudget, 0)
  const totalRemaining = totalRequired - totalUsed

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-500 text-sm mt-1">Budget and project reporting overview</p>
        </div>
        <button className="flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Planned', value: fmt(totalPlanned), color: 'text-violet-600', bg: 'bg-violet-50' },
          { label: 'Total Balance', value: fmt(totalBalance), color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Total Required', value: fmt(totalRequired), color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Used', value: fmt(totalUsed), color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-4 text-center`}>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
          <FileBarChart2 className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold text-gray-800">Project Budget Report</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-5 py-3">Project</th>
                <th className="text-left px-4 py-3">Period</th>
                <th className="text-right px-4 py-3">Planned</th>
                <th className="text-right px-4 py-3">Balance</th>
                <th className="text-right px-4 py-3">Required</th>
                <th className="text-right px-4 py-3">Used</th>
                <th className="text-right px-5 py-3">Variance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockProjects.map((p) => {
                const variance = p.reportingPeriod.requiredBudget - p.reportingPeriod.usedBudget
                return (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-gray-800">{p.name}</td>
                    <td className="px-4 py-3 text-gray-500">{p.reportingPeriod.label}</td>
                    <td className="px-4 py-3 text-right text-gray-700">{fmt(p.plannedBudget)}</td>
                    <td className="px-4 py-3 text-right text-emerald-600 font-medium">{fmt(p.balanceOnAccount)}</td>
                    <td className="px-4 py-3 text-right text-gray-700">{fmt(p.reportingPeriod.requiredBudget)}</td>
                    <td className="px-4 py-3 text-right text-blue-600 font-medium">{fmt(p.reportingPeriod.usedBudget)}</td>
                    <td className="px-5 py-3 text-right">
                      <span className={`inline-flex items-center gap-1 font-semibold ${variance > 0 ? 'text-emerald-600' : variance < 0 ? 'text-red-500' : 'text-gray-400'}`}>
                        {variance > 0 ? <TrendingUp className="w-3 h-3" /> : variance < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                        {fmt(Math.abs(variance))}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-gray-50 font-semibold text-gray-700 text-sm border-t border-gray-200">
              <tr>
                <td className="px-5 py-3" colSpan={2}>Total</td>
                <td className="px-4 py-3 text-right">{fmt(totalPlanned)}</td>
                <td className="px-4 py-3 text-right text-emerald-600">{fmt(totalBalance)}</td>
                <td className="px-4 py-3 text-right">{fmt(totalRequired)}</td>
                <td className="px-4 py-3 text-right text-blue-600">{fmt(totalUsed)}</td>
                <td className={`px-5 py-3 text-right ${totalRemaining >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>{fmt(Math.abs(totalRemaining))}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}
