import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [sent, setSent] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        const previous = JSON.parse(localStorage.getItem('contactMessages') || '[]')
        previous.unshift({ ...form, created: new Date().toISOString() })
        localStorage.setItem('contactMessages', JSON.stringify(previous))
        setForm({ name: '', email: '', message: '' })
        setSent(true)
        setTimeout(() => setSent(false), 3000)
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow">
                <h2 className="text-xl font-semibold">Contact Us</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">This contact form saves messages locally (demo).</p>

                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full p-3 rounded-md border" />
                    <input required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full p-3 rounded-md border" />
                    <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Message" className="w-full p-3 rounded-md border" rows={5} />
                    <div className="flex items-center gap-3">
                        <button className="px-4 py-2 rounded-md bg-green-600 text-white">Send message</button>
                        {sent && <div className="text-sm text-green-700 dark:text-green-400">Message saved locally.</div>}
                    </div>
                </form>
            </div>

            <div className="card p-4 bg-white dark:bg-gray-800 rounded-md shadow">
                <h3 className="font-semibold">Previously sent messages (demo)</h3>
                <MessagesPreview />
            </div>
        </motion.div>
    )
}

function MessagesPreview() {
    const msgs = JSON.parse(localStorage.getItem('contactMessages') || '[]')
    if (msgs.length === 0) return <p className="text-sm text-gray-500 dark:text-gray-300 mt-2">No messages yet.</p>
    return (
        <ul className="mt-3 space-y-2">
            {msgs.map((m, i) => (
                <li key={i} className="p-3 border rounded-md text-sm bg-gray-50 dark:bg-gray-700">
                    <div className="font-medium">{m.name} — <span className="text-gray-500 dark:text-gray-300">{m.email}</span></div>
                    <div className="text-gray-600 dark:text-gray-200 mt-1">{m.message}</div>
                    <div className="text-xs text-gray-400 dark:text-gray-300 mt-1">{new Date(m.created).toLocaleString()}</div>
                </li>
            ))}
        </ul>
    )
}
