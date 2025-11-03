import React from 'react'
import { motion } from 'framer-motion'

export default function Home() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <section className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow">
                <h1 className="text-2xl font-bold">E‑Waste Management System</h1>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                    This is your original project home page preserved. I added new pages and features without modifying core content.
                </p>
            </section>

            <section className="grid md:grid-cols-3 gap-4">
                <div className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow">
                    <h3 className="font-semibold">Quick Actions</h3>
                    <ul className="mt-3 text-sm text-gray-600 dark:text-gray-300 space-y-2">
                        <li>• Request a pickup</li>
                        <li>• Learn about e‑waste</li>
                        <li>• View collection statistics</li>
                    </ul>
                </div>
                <div className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow md:col-span-2">
                    <h3 className="font-semibold">Project Status</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                        Added: Pickup form (localStorage), Awareness page, Contact form, Statistics page with charts.
                    </p>
                </div>
            </section>
        </motion.div>
    )
}
