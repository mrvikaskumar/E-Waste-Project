import React from 'react'
import { motion } from 'framer-motion'

export default function Statistics() {
    // Example: dummy stats cards
    const stats = [
        { label: 'Pickups Today', value: 12 },
        { label: 'Total Pickups', value: 134 },
        { label: 'Messages Received', value: 45 },
    ]

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="card">
                <h2 className="text-xl font-semibold">Statistics</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
                {stats.map(s => (
                    <div key={s.label} className="card">
                        <h3 className="font-semibold">{s.value}</h3>
                        <p className="text-sm text-gray-600 mt-1">{s.label}</p>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}
