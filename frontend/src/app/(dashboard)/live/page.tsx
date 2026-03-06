"use client"

import { useState } from "react"
import Image from "next/image"
import VideocamIcon from '@mui/icons-material/Videocam'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import PeopleIcon from '@mui/icons-material/People'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import { LiveSession } from "@/types/types"
import Link from "next/link"
import CreateLiveSession from "@/components/CreateLiveSession"

const LiveSessionsListing = () => {
    const [filter, setFilter] = useState<'all' | 'upcoming' | 'live'>('all')

    // Sample data
    const sessions: LiveSession[] = [
        {
            id: '1',
            title: 'Live Q&A: Building Your First Startup',
            shortDescription: 'Interactive session on startup fundamentals and common pitfalls',
            date: '2026-02-25',
            time: '14:00',
            duration: 90,
            instructor: {
                name: 'Sarah Martinez',
                image: '/steve-biko.jpg'
            },
            price: 29.99,
            level: 'Beginner',
            category: 'Entrepreneurship',
            coverImage: '/entre-passion.jpg',
            enrolledCount: 23,
            maxParticipants: 50,
            status: 'upcoming'
        },
        {
            id: '2',
            title: 'Advanced React Patterns Workshop',
            shortDescription: 'Deep dive into compound components, render props, and custom hooks',
            date: '2026-02-26',
            time: '16:00',
            duration: 120,
            instructor: {
                name: 'John Doe',
                image: '/steve-biko.jpg'
            },
            price: 49.99,
            level: 'Advanced',
            category: 'Development',
            coverImage: '/marvin-meyer.jpg',
            enrolledCount: 45,
            maxParticipants: 50,
            status: 'live'
        },
    ]

    const filteredSessions = sessions.filter(s => filter === 'all' || s.status === filter)

    const getStatusBadge = (status: string) => {
        const styles = {
            upcoming: 'bg-blue-100 text-blue-700',
            live: 'bg-red-100 text-red-700 animate-pulse',
            completed: 'bg-gray-100 text-gray-700'
        }
        return (
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${styles[status as keyof typeof styles]}`}>
                {status === 'live' && '● '}{status}
            </span>
        )
    }

    return (
        <section className="min-h-screen py-8 px-6 p-4 m-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Sessions</h1>
                    <p className="text-gray-600">Join interactive sessions with expert instructors</p>
                </div>
                <div className="flex justify-between">
                {/* Filters */}
                <div className="flex gap-3 mb-8">
                    {['all', 'upcoming', 'live'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f as any)}
                            className={`px-6 py-2 rounded-xl font-semibold capitalize transition-all ${
                                filter === f
                                    ? 'bg-accent text-white shadow-md shadow-accent/20'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
                <div className="">
                    <button className="cursor-pointer px-6 py-2 rounded-xl font-semibold capitalize transition-all bg-black text-white shadow-md hover:bg-gray-400 hover:text-secondary">
                        <Link href="/new-live-session">
                            + Live Session
                        </Link>
                    </button>
                </div>
                </div>
            

                {/* Sessions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSessions.map((session) => (
                        <div key={session.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer group">
                           <Link href={`/lives/${session.id}`}>
                            {/* Cover Image */}
                            <div className="relative h-48 overflow-hidden">
                                <img 
                                    src={session.coverImage} 
                                    alt={session.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                
                                {/* Status Badge */}
                                <div className="absolute top-4 right-4">
                                    {getStatusBadge(session.status)}
                                </div>

                                {/* Instructor */}
                                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                                    <img 
                                        src={session.instructor.image}
                                        alt={session.instructor.name}
                                        className="w-10 h-10 rounded-full border-2 border-white"
                                    />
                                    <span className="text-white text-sm font-semibold">{session.instructor.name}</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs font-semibold text-accent uppercase tracking-wide">
                                        {session.category}
                                    </span>
                                    <span className="text-gray-300">•</span>
                                    <span className="text-xs text-gray-500">{session.level}</span>
                                </div>

                                <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2">
                                    {session.title}
                                </h3>

                                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                    {session.shortDescription}
                                </p>

                                {/* Meta Info */}
                                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                                    <div className="flex items-center gap-1">
                                        <CalendarTodayIcon sx={{ fontSize: 14 }} />
                                        <span>{new Date(session.date).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <AccessTimeIcon sx={{ fontSize: 14 }} />
                                        <span>{session.duration}min</span>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <div>
                                        <span className="text-2xl font-bold text-gray-900">
                                            ${session.price}
                                        </span>
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        {session.enrolledCount}/{session.maxParticipants} enrolled
                                    </div>
                                </div>
                            </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default LiveSessionsListing
