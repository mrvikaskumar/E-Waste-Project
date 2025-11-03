import React from 'react'
import { motion } from 'framer-motion'

const CARDS = [
    { title: 'Why e-waste matters', body: 'E-waste contains hazardous materials like lead and mercury. Proper disposal prevents environmental contamination.' },
    { title: 'How to prepare for pickup', body: 'Backup data, remove personal info, and separate batteries before requesting a pickup.' },
    { title: 'Donate or repair', body: 'If devices still work, consider donating or repairing to extend their life.' }
]

export default function Awareness() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow">
                <h2 className="text-xl font-semibold">E-Waste Awareness</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Short tips and facts about responsible recycling.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
                {CARDS.map(c => (
                    <motion.div key={c.title} whileHover={{ y: -6, scale: 1.03 }} className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow transition-transform">
                        <h3 className="font-semibold">{c.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{c.body}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}
