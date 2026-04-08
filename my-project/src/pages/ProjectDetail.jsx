import { useParams, Link } from 'react-router-dom'
import { mockProjects } from '../data/mockData'
import {
  ArrowLeft, Calendar, DollarSign, MapPin, User,
  Activity, CheckCircle2, Clock, FileBarChart2, TrendingDown
} from 'lucide-react'

const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

const statusStyle = {
  Active: 'bg-emerald-100 text-emerald-700',
  Completed: 'bg-blue-100 text-blue-700',
  Pending: 'bg-amber-100 text-amber-700',
}

export default function ProjectDetail() {
  const { id } = useParams()
  const project = mockProjects.find(p => p.id === Number(id))

  if (!project) return (
    <div className="text-center py-20 text-gray-400">
      <p className="text-lg font-medium">Project not found</p>
      <Link to="/projects" className="text-blue-600 text-sm mt-2 inline-block hover:underline">← Back to Projects</Link>
    </div>
  )

  const { reportingPeriod: rp } = project
  const balance = rp.requiredBudget - rp.usedBudget
  const pct = project.plannedBudget > 0 ? Math.round((rp.usedBudget / project.plannedBudget) * 100) : 0

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back */}
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold">{project.name}</h1>
            <div className="flex items-center gap-4 mt-2 text-blue-200 text-sm">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {project.startDate}</span>
              <span>→</span>
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {project.endDate}</span>
            </div>
          </div>
          <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusStyle[project.status]}`}>
            {project.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Budget Cards */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
          <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center mx-auto mb-3">
            <DollarSign className="w-5 h-5 text-violet-600" />
          </div>
          <p className="text-xs text-gray-400 mb-1">Planned Budget</p>
          <p className="text-xl font-bold text-gray-900">{fmt(project.plannedBudget)}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-3">
            <TrendingDown className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-xs text-gray-400 mb-1">Balance on Account</p>
          <p className="text-xl font-bold text-emerald-600">{fmt(project.balanceOnAccount)}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Activity className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-xs text-gray-400 mb-1">Budget Used ({rp.label})</p>
          <p className="text-xl font-bold text-blue-600">{fmt(rp.usedBudget)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Reporting Period */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <FileBarChart2 className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold text-gray-800">Reporting Period — {rp.label}</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Required Budget</span>
              <span className="font-semibold text-gray-800">{fmt(rp.requiredBudget)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Used Budget</span>
              <span className="font-semibold text-blue-600">{fmt(rp.usedBudget)}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-500">Remaining</span>
              <span className={`font-semibold ${balance >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>{fmt(balance)}</span>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Overall budget utilization</span>
              <span>{pct}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${pct > 90 ? 'bg-red-500' : pct > 60 ? 'bg-amber-500' : 'bg-blue-500'}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Funders */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold text-gray-800">Project Funders</h2>
          </div>
          <div className="space-y-3">
            {project.funders.map((f, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{f.name}</p>
                  <p className="text-xs text-gray-400 flex items-start gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 mt-0.5 shrink-0" /> {f.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
