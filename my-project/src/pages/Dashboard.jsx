import { mockProjects } from '../data/mockData'
import { Link } from 'react-router-dom'
import {
  FolderKanban, DollarSign, TrendingUp, AlertCircle,
  ArrowRight, CheckCircle2, Clock, Activity
} from 'lucide-react'

const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export default function Dashboard() {
  const total = mockProjects.length
  const active = mockProjects.filter(p => p.status === 'Active').length
  const completed = mockProjects.filter(p => p.status === 'Completed').length
  const totalBudget = mockProjects.reduce((s, p) => s + p.plannedBudget, 0)
  const totalUsed = mockProjects.reduce((s, p) => s + p.reportingPeriod.usedBudget, 0)
  const totalBalance = mockProjects.reduce((s, p) => s + p.balanceOnAccount, 0)

  const stats = [
    { label: 'Total Projects', value: total, icon: FolderKanban, color: 'bg-blue-500', light: 'bg-blue-50 text-blue-600' },
    { label: 'Active Projects', value: active, icon: Activity, color: 'bg-emerald-500', light: 'bg-emerald-50 text-emerald-600' },
    { label: 'Total Budget', value: fmt(totalBudget), icon: DollarSign, color: 'bg-violet-500', light: 'bg-violet-50 text-violet-600' },
    { label: 'Balance on Account', value: fmt(totalBalance), icon: TrendingUp, color: 'bg-amber-500', light: 'bg-amber-50 text-amber-600' },
  ]

  const statusColor = {
    Active: 'bg-emerald-100 text-emerald-700',
    Completed: 'bg-blue-100 text-blue-700',
    Pending: 'bg-amber-100 text-amber-700',
  }

  const statusIcon = {
    Active: <Activity className="w-3 h-3" />,
    Completed: <CheckCircle2 className="w-3 h-3" />,
    Pending: <Clock className="w-3 h-3" />,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Overview of all your projects and budgets</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${s.light} flex items-center justify-center`}>
              <s.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-800 mb-4">Budget Utilization per Project</h2>
          <div className="space-y-4">
            {mockProjects.map((p) => {
              const pct = p.plannedBudget > 0 ? Math.round((p.reportingPeriod.usedBudget / p.plannedBudget) * 100) : 0
              return (
                <div key={p.id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{p.name}</span>
                    <span className="text-gray-500">{pct}% used</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${pct > 90 ? 'bg-red-500' : pct > 60 ? 'bg-amber-500' : 'bg-blue-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>Used: {fmt(p.reportingPeriod.usedBudget)}</span>
                    <span>Planned: {fmt(p.plannedBudget)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-800 mb-4">Quick Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Completed</span>
              <span className="font-semibold text-gray-800">{completed} projects</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Total Used (Period)</span>
              <span className="font-semibold text-gray-800">{fmt(totalUsed)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Total Balance</span>
              <span className="font-semibold text-emerald-600">{fmt(totalBalance)}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-500">Total Funders</span>
              <span className="font-semibold text-gray-800">
                {mockProjects.reduce((s, p) => s + p.funders.length, 0)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Recent Projects</h2>
          <Link to="/projects" className="text-blue-600 text-sm flex items-center gap-1 hover:underline">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="divide-y divide-gray-50">
          {mockProjects.slice(0, 3).map((p) => (
            <div key={p.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
                  <FolderKanban className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.funders.map(f => f.name).join(', ')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-700">{fmt(p.plannedBudget)}</span>
                <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${statusColor[p.status]}`}>
                  {statusIcon[p.status]} {p.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
