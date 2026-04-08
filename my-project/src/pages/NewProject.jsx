import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react'

const emptyFunder = { name: '', address: '' }

export default function NewProject() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    startDate: '',
    endDate: '',
    status: 'Pending',
    plannedBudget: '',
    balanceOnAccount: '',
    funders: [{ ...emptyFunder }],
    reportingPeriod: {
      label: '',
      requiredBudget: '',
      usedBudget: '',
    },
  })

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }))
  const setRp = (field, value) => setForm(f => ({ ...f, reportingPeriod: { ...f.reportingPeriod, [field]: value } }))

  const addFunder = () => setForm(f => ({ ...f, funders: [...f.funders, { ...emptyFunder }] }))
  const removeFunder = (i) => setForm(f => ({ ...f, funders: f.funders.filter((_, idx) => idx !== i) }))
  const setFunder = (i, field, value) => setForm(f => {
    const funders = [...f.funders]
    funders[i] = { ...funders[i], [field]: value }
    return { ...f, funders }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Will connect to API later
    alert('Project saved! (API integration pending)')
    navigate('/projects')
  }

  const inputCls = "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
  const labelCls = "block text-sm font-medium text-gray-700 mb-1"

  return (
    <div className="max-w-3xl space-y-6">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">New Project</h1>
        <p className="text-gray-500 text-sm mt-1">Fill in the details to create a new project</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
          <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide text-blue-600">Project Information</h2>
          <div>
            <label className={labelCls}>Project Name *</label>
            <input required className={inputCls} placeholder="e.g. Rural Road Construction" value={form.name} onChange={e => set('name', e.target.value)} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Start Date *</label>
              <input required type="date" className={inputCls} value={form.startDate} onChange={e => set('startDate', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>End Date *</label>
              <input required type="date" className={inputCls} value={form.endDate} onChange={e => set('endDate', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Status</label>
              <select className={inputCls} value={form.status} onChange={e => set('status', e.target.value)}>
                {['Pending', 'Active', 'Completed'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Budget */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
          <h2 className="font-semibold text-sm uppercase tracking-wide text-blue-600">Budget</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Planned Budget (USD) *</label>
              <input required type="number" min="0" className={inputCls} placeholder="0.00" value={form.plannedBudget} onChange={e => set('plannedBudget', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Balance on Account (USD)</label>
              <input type="number" min="0" className={inputCls} placeholder="0.00" value={form.balanceOnAccount} onChange={e => set('balanceOnAccount', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Reporting Period */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
          <h2 className="font-semibold text-sm uppercase tracking-wide text-blue-600">Reporting Period</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Period Label</label>
              <input className={inputCls} placeholder="e.g. Q1 2024" value={form.reportingPeriod.label} onChange={e => setRp('label', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Required Budget (USD)</label>
              <input type="number" min="0" className={inputCls} placeholder="0.00" value={form.reportingPeriod.requiredBudget} onChange={e => setRp('requiredBudget', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Used Budget (USD)</label>
              <input type="number" min="0" className={inputCls} placeholder="0.00" value={form.reportingPeriod.usedBudget} onChange={e => setRp('usedBudget', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Funders */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-sm uppercase tracking-wide text-blue-600">Funders</h2>
            <button type="button" onClick={addFunder} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
              <Plus className="w-4 h-4" /> Add Funder
            </button>
          </div>
          {form.funders.map((f, i) => (
            <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-gray-50 rounded-xl relative">
              <div>
                <label className={labelCls}>Funder Name *</label>
                <input required className={inputCls} placeholder="e.g. World Bank" value={f.name} onChange={e => setFunder(i, 'name', e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Address *</label>
                <input required className={inputCls} placeholder="Full address" value={f.address} onChange={e => setFunder(i, 'address', e.target.value)} />
              </div>
              {form.funders.length > 1 && (
                <button type="button" onClick={() => removeFunder(i)} className="absolute top-3 right-3 text-red-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button type="submit" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors">
            <Save className="w-4 h-4" /> Save Project
          </button>
          <Link to="/projects" className="flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2.5 rounded-xl transition-colors text-sm">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
