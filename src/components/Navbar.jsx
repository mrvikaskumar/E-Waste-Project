import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'


const links = [
    { to: '/', label: 'Home' },
    { to: '/pickup', label: 'Pickup' },
    { to: '/awareness', label: 'Awareness' },
    { to: '/stats', label: 'Statistics' },
    { to: '/contact', label: 'Contact' }
]


export default function Navbar() {
    return (
        <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white shadow-sm">
            <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white font-bold">E</div>
                    <div>
                        <div className="font-semibold">E-Waste Management</div>
                        <div className="text-xs text-gray-500">Recycle | Reuse | Responsible</div>
                    </div>
                </div>
                <nav className="flex gap-4">
                    {links.map(l => (
                        <NavLink key={l.to} to={l.to} className={({ isActive }) => isActive ? 'px-3 py-2 rounded-md bg-green-50 text-green-700' : 'px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100'}>{l.label}</NavLink>
                    ))}
                </nav>
            </div>
        </motion.header>
    )
}