import { mockProjects } from '../data/mockData'
import { MapPin, FolderKanban, Users } from 'lucide-react'

const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export default function Funders() {
  // Build unique funders with their projects
  const funderMap = {}
  mockProjects.forEach(p => {
    p.funders.forEach(f => {
      if (!funderMap[f.name]) funderMap[f.name] = { ...f, projects: [] }
      funderMap[f.name].projects.push({ name: p.name, budget: p.plannedBudget, status: p.status })
    })
  })
  const funders = Object.values(funderMap)

  const statusStyle = {
    Active: 'bg-emerald-100 text-emerald-700',
    Completed: 'bg-blue-100 text-blue-700',
    Pending: 'bg-amber-100 text-amber-700',
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Funders</h1>
        <p className="text-gray-500 text-sm mt-1">{funders.length} funder(s) across all projects</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {funders.map((f, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900">{f.name}</h3>
                <p className="text-xs text-gray-400 flex items-start gap-1 mt-1">
                  <MapPin className="w-3 h-3 mt-0.5 shrink-0" /> {f.address}
                </p>
              </div>
            </div>

            <div className="border-t border-gray-50 pt-3">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2 flex items-center gap-1">
                <FolderKanban className="w-3 h-3" /> Funded Projects
              </p>
              <div className="space-y-2">
                {f.projects.map((p, j) => (
                  <div key={j} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                    <span className="text-sm text-gray-700 font-medium">{p.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{fmt(p.budget)}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusStyle[p.status]}`}>{p.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
