import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// Default form state
const initial = { name: '', phone: '', address: '', notes: '', wasteTypes: [] }

// Waste type options
const WASTE_OPTIONS = ['Laptop', 'Phone', 'Battery', 'Charger']

export default function Pickup() {
    const [form, setForm] = useState(initial)
    const [saved, setSaved] = useState([])
    const [msg, setMsg] = useState('')

    // Load saved pickups from localStorage
    useEffect(() => {
        const raw = localStorage.getItem('pickups')
        if (raw) setSaved(JSON.parse(raw))
    }, [])

    // Toggle waste type selection
    function toggleWaste(type) {
        setForm(prev => ({
            ...prev,
            wasteTypes: prev.wasteTypes.includes(type)
                ? prev.wasteTypes.filter(t => t !== type)
                : [...prev.wasteTypes, type]
        }))
    }

    // Save pickup request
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
            {/* Pickup Form */}
            <div className="card">
                <h2 className="text-xl font-semibold">Request E-Waste Pickup</h2>
                <p className="text-sm text-gray-600 mt-1">
                    Fill this form to request a local pickup. Data is stored in browser localStorage for demo purposes.
                </p>

                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                            required
                            value={form.name}
                            onChange={e => setForm({ ...form, name: e.target.value })}
                            placeholder="Full name"
                            className="p-3 rounded-md border"
                        />
                        <input
                            required
                            value={form.phone}
                            onChange={e => setForm({ ...form, phone: e.target.value })}
                            placeholder="Phone"
                            className="p-3 rounded-md border"
                        />
                    </div>

                    <textarea
                        required
                        value={form.address}
                        onChange={e => setForm({ ...form, address: e.target.value })}
                        placeholder="Pickup address"
                        className="w-full p-3 rounded-md border"
                        rows={3}
                    />

                    {/* Waste types */}
                    <div>
                        <div className="text-sm font-medium">Waste types</div>
                        <div className="flex gap-2 flex-wrap mt-2">
                            {WASTE_OPTIONS.map(t => (
                                <button
                                    type="button"
                                    key={t}
                                    onClick={() => toggleWaste(t)}
                                    className={`px-3 py-1 rounded-full border ${form.wasteTypes.includes(t) ? 'bg-green-50 text-green-700' : 'bg-white'
                                        }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <textarea
                        value={form.notes}
                        onChange={e => setForm({ ...form, notes: e.target.value })}
                        placeholder="Notes (optional)"
                        className="w-full p-3 rounded-md border"
                        rows={2}
                    />

                    <div className="flex items-center gap-3">
                        <button className="px-4 py-2 rounded-md bg-green-600 text-white">Save request</button>
                        {msg && <div className="text-sm text-green-700">{msg}</div>}
                    </div>
                </form>
            </div>

            {/* Saved Requests */}
            <div className="card">
                <h3 className="font-semibold">Saved Requests</h3>
                {saved.length === 0 ? (
                    <p className="text-sm text-gray-500 mt-2">No requests yet.</p>
                ) : (
                    <ul className="mt-3 space-y-2">
                        {saved.map(s => (
                            <li key={s.id} className="p-3 border rounded-md">
                                <div className="flex justify-between text-sm">
                                    <div>
                                        <strong>{s.name}</strong> — {s.phone}
                                    </div>
                                    <div className="text-gray-500">{new Date(s.created).toLocaleString()}</div>
                                </div>
                                <div className="text-xs text-gray-600 mt-1">{s.address}</div>
                                <div className="text-xs text-gray-600 mt-1">
                                    Types: {s.wasteTypes.join(', ') || '—'}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.div>
    )
}
