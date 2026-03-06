"use client"

import Link from "next/link"

const Notifications = () => {
    return (
        <section className="px-8 py-12 min-h-[80vh] flex flex-col items-center justify-center text-center">
            <div className="max-w-md mx-auto space-y-6">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Notifications</h1>
                    <p className="text-slate-500 leading-relaxed">
                        No notifications yet !. <br />
                        It might be time to start checking your notifications.
                    </p>
                </div>
                
                <button 
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 active:scale-95 disabled:opacity-50"
                >
                    <Link href="/list/courses">Start Learning</Link>
                </button>
            </div>
        </section>
    )
}

export default Notifications