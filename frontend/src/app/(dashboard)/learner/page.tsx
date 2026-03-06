"use client"

import {
    School,
    EmojiEvents,
    AccessTime,
    CheckCircle,
    Assignment,
    Quiz,
    Message,
} from "@mui/icons-material"
import StatCard from "@/components/StatCard"
import CalendarBoard from "@/components/CalendarBoard"
import LearnerCourses from "@/components/LearnerCourses"
import Link from "next/link"

const stats = [
    {
        icon: <School fontSize="medium" sx={{ color: "#007FD0" }} />,
        value: "6",
        label: "Courses in progress",
        iconBg: "#e8f0f5ff",
        hint: { text: "+2 this month", positive: true },
    },
    {
        icon: <CheckCircle fontSize="medium" sx={{ color: "#099568" }} />,
        value: "14",
        label: "Cours completed",
        iconBg: "#e3f3eeff",
        hint: { text: "+1 this week", positive: true },
    },
    {
        icon: <EmojiEvents fontSize="medium" sx={{ color: "#E59F08" }} />,
        value: "5",
        label: "Certificates",
        iconBg: "#fdf3dcff",
        hint: { text: "+1 this month", positive: true },
    },
    {
        icon: <AccessTime fontSize="medium" sx={{ color: "#9B59B6" }} />,
        value: "132h",
        label: "Learning hours",
        iconBg: "#f3e8f9ff",
        hint: { text: "+8h this week", positive: true },
    },
]

const todoItems = [
    {
        count: 3,
        label: "Exercises to submit",
        sub: "Due in 2 days",
        bg: "bg-red-50",
        ring: "bg-red-100",
        text: "text-red-600",
    },
    {
        count: 2,
        label: "Quizzes to take",
        sub: "React advanced section",
        bg: "bg-yellow-50",
        ring: "bg-yellow-100",
        text: "text-yellow-600",
    },
    {
        count: 1,
        label: "Unread messages",
        sub: "New today",
        bg: "bg-blue-50",
        ring: "bg-blue-100",
        text: "text-blue-600",
    },
]

const upcomingLives = [
    {
        id: "1",
        title: "TypeScript avancé — Génériques",
        instructor: "Tom Rivera",
        date: "Lun 24 fév",
        time: "18h00",
        color: "bg-violet-400",
    },
    {
        id: "2",
        title: "Atelier React Performance",
        instructor: "Sarah Johnson",
        date: "Mer 26 fév",
        time: "19h30",
        color: "bg-emerald-400",
    },
]

const LearnerPage = () => {
    return (
        <div className="ml-8 mr-4 my-8">
            {/* Page header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-1">Dashboard</h1>
                <p className="text-gray-600">Welcome! Here's where you are in your learning.</p>
            </div>

            <div className="flex gap-4">
                {/* ── Main column (3/4) ── */}
                <section className="w-3/4 flex flex-col gap-4">
                    {/* Stats row */}
                    <div className="text-black bg-white py-4 px-6 border border-gray-200 rounded-xl shadow-sm">
                        <section className="flex justify-between">
                            {stats.map((stat, index) => (
                                <>
                                    <StatCard
                                        key={stat.label}
                                        icon={stat.icon}
                                        value={stat.value}
                                        label={stat.label}
                                        iconBg={stat.iconBg}
                                        hint={stat.hint}
                                    />
                                    {index < stats.length - 1 && (
                                        <div className="h-10 w-px bg-gray-200 mx-4 shrink-0 self-center" />
                                    )}
                                </>
                            ))}
                        </section>
                    </div>

                    {/* My enrolled courses table */}
                    <LearnerCourses />

                    {/* Upcoming live sessions */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">Upcoming live sessions</h2>
                                <p className="text-sm text-gray-500">Live sessions you are enrolled in</p>
                            </div>
                            <Link href="/lives" className="text-sm font-semibold text-accent hover:underline">
                                See all
                            </Link>
                        </div>
                        <div className="p-6 flex flex-col gap-3">
                            {upcomingLives.map((session) => (
                                <div
                                    key={session.id}
                                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 border border-gray-100 transition-colors"
                                >
                                    <span className={`w-3 h-3 rounded-full shrink-0 ${session.color}`} />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-gray-900 text-sm truncate">{session.title}</p>
                                        <p className="text-xs text-gray-500 mt-0.5">par {session.instructor}</p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <p className="text-sm font-semibold text-gray-800">{session.date}</p>
                                        <p className="text-xs text-gray-500">{session.time}</p>
                                    </div>
                                    <Link
                                        href={`/live/${session.id}`}
                                        className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-bold hover:opacity-90 transition-opacity shrink-0"
                                    >
                                        Join
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Sidebar (1/4) ── */}
                <section className="w-1/4 flex flex-col gap-4">
                    <CalendarBoard />

                    {/* To-do panel */}
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
                        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
                            To-do
                        </h3>
                        <div className="space-y-3">
                            {todoItems.map((item) => (
                                <div key={item.label} className={`flex items-center gap-3 p-3 ${item.bg} rounded-xl`}>
                                    <div
                                        className={`w-8 h-8 rounded-full ${item.ring} flex items-center justify-center shrink-0`}
                                    >
                                        <span className={`${item.text} font-bold text-sm`}>{item.count}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                                        <p className="text-xs text-gray-500">{item.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
                        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
                            Quick access
                        </h3>
                        <div className="flex flex-col gap-2">
                            <Link
                                href="/list/courses"
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                            >
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                    <School sx={{ fontSize: 18, color: "#007FD0" }} />
                                </div>
                                <span className="text-sm font-semibold text-gray-800">Explore courses</span>
                            </Link>
                            <Link
                                href="/exercises"
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                            >
                                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                                    <Assignment sx={{ fontSize: 18, color: "#e53e3e" }} />
                                </div>
                                <span className="text-sm font-semibold text-gray-800">My exercises</span>
                            </Link>
                            <Link
                                href="/certificates"
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                            >
                                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                                    <EmojiEvents sx={{ fontSize: 18, color: "#E59F08" }} />
                                </div>
                                <span className="text-sm font-semibold text-gray-800">My certificates</span>
                            </Link>
                            <Link
                                href="/messages"
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                            >
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                    <Message sx={{ fontSize: 18, color: "#099568" }} />
                                </div>
                                <span className="text-sm font-semibold text-gray-800">Messages</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default LearnerPage