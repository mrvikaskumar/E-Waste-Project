import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const initial = { name: '', phone: '', address: '', notes: '', wasteTypes: [] }
const WASTE_OPTIONS = ['Laptop', 'Phone', 'Battery', 'Charger']

export default function Pickup() {
    const [form, setForm] = useState(initial)
    const [saved, setSaved] = useState([])
    const [msg, setMsg] = useState('')
    const [filter, setFilter] = useState('All')
    const [sortBy, setSortBy] = useState('Latest')

    useEffect(() => {
        const raw = localStorage.getItem('pickups')
        if (raw) setSaved(JSON.parse(raw))
    }, [])

    const displayed = saved
        .filter(s => filter === 'All' || s.wasteTypes.includes(filter))
        .sort((a, b) => sortBy === 'Latest' ? b.id - a.id : a.name.localeCompare(b.name))

    function toggleWaste(type) {
        setForm(prev => ({
            ...prev,
            wasteTypes: prev.wasteTypes.includes(type)
                ? prev.wasteTypes.filter(t => t !== type)
                : [...prev.wasteTypes, type]
        }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        const record = { ...form, id: Date.now(), created: new Date().toISOString() }
        const next = [record, ...saved]
        setSaved(next)
        localStorage.setItem('pickups', JSON.stringify(next))
        setForm(initial)
        setMsg('Pickup request saved locally — teacher demo ready.')
        setTimeout(() => setMsg(''), 3500)
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow">
                <h2 className="text-xl font-semibold">Request E-Waste Pickup</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Fill this form to request a local pickup. Data is stored in browser localStorage for demo purposes.
                </p>

                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="p-3 rounded-md border" />
                        <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="p-3 rounded-md border" />
                    </div>

                    <textarea required value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Pickup address" className="w-full p-3 rounded-md border" rows={3} />

                    <div>
                        <div className="text-sm font-medium">Waste types</div>
                        <div className="flex gap-2 flex-wrap mt-2">
                            {WASTE_OPTIONS.map(t => (
                                <button
                                    type="button"
                                    key={t}
                                    onClick={() => toggleWaste(t)}
                                    className={`px-3 py-1 rounded-full border ${form.wasteTypes.includes(t) ? 'bg-green-50 text-green-700' : 'bg-white dark:bg-gray-700'}`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Notes (optional)" className="w-full p-3 rounded-md border" rows={2} />

                    <div className="flex items-center gap-3">
                        <button className="px-4 py-2 rounded-md bg-green-600 text-white">Save request</button>
                        {msg && <div className="text-sm text-green-700 dark:text-green-400">{msg}</div>}
                    </div>
                </form>
            </div>

            {/* Filter & Sort */}
            <div className="flex gap-3">
                <select value={filter} onChange={e => setFilter(e.target.value)} className="p-2 border rounded-md">
                    <option value="All">All types</option>
                    {WASTE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>

                <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="p-2 border rounded-md">
                    <option value="Latest">Sort by Latest</option>
                    <option value="Name">Sort by Name</option>
                </select>
            </div>

            {/* Saved Requests */}
            <div className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow">
                <h3 className="font-semibold">Saved Requests</h3>
                {displayed.length === 0 ? (
                    <p className="text-sm text-gray-500 dark:text-gray-300 mt-2">No requests yet.</p>
                ) : (
                    <ul className="mt-3 space-y-2">
                        {displayed.map(s => (
                            <li key={s.id} className="p-3 border rounded-md bg-gray-50 dark:bg-gray-700">
                                <div className="flex justify-between text-sm">
                                    <div><strong>{s.name}</strong> — {s.phone}</div>
                                    <div className="text-gray-500 dark:text-gray-300">{new Date(s.created).toLocaleString()}</div>
                                </div>
                                <div className="text-xs text-gray-600 dark:text-gray-200 mt-1">{s.address}</div>
                                <div className="text-xs text-gray-600 dark:text-gray-200 mt-1">Types: {s.wasteTypes.join(', ') || '—'}</div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.div>
    )
}
