"use client"

import { useState } from "react"
import Image from "next/image"
import VideocamIcon from '@mui/icons-material/Videocam'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import PeopleIcon from '@mui/icons-material/People'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { LiveSession } from "@/types/types"


import { useEffect } from "react"

const LiveSessionDetails = ({ sessionId }: { sessionId: string }) => {
    const [enrolled, setEnrolled] = useState(false)
    const [countdown, setCountdown] = useState<{days: number, hours: number, minutes: number, seconds: number} | null>(null)

    // Sample session data
    const session: LiveSession & { 
        description: string, 
        topics: string[], 
        targetAudience: string[],
        whatYouWillLearn: string[]
    } = {
        id: '1',
        title: 'Live Q&A: Building Your First Startup',
        shortDescription: 'Interactive session on startup fundamentals and common pitfalls',
        description: 'Join this intensive live session where we\'ll tackle the most common challenges faced by first-time founders. We\'ll cover everything from idea validation to MVP development, fundraising basics, and avoiding the typical mistakes that kill 90% of startups in their first year.',
        date: '2026-02-25',
        time: '14:00',
        duration: 90,
        instructor: {
            name: 'Steve Biko',
            image: '/steve-biko.jpg'
        },
        price: 29.99,
        level: 'Beginner',
        category: 'Entrepreneurship',
        coverImage: '/marvin-meyer.jpg',
        enrolledCount: 23,
        maxParticipants: 50,
        status: 'upcoming',
        topics: ['Idea Validation', 'MVP Development', 'Fundraising', 'Team Building', 'Product-Market Fit'],
        targetAudience: ['Aspiring entrepreneurs', 'First-time founders', 'Early-stage startup teams'],
        whatYouWillLearn: [
            'How to validate your startup idea in 2 weeks',
            'Building an MVP without technical skills',
            'Preparing for your first investor pitch',
            'Common pitfalls and how to avoid them'
        ]
    }

    // Countdown logic
    useEffect(() => {
        if (!enrolled) return

        const targetDate = new Date(`${session.date}T${session.time}`).getTime()

        const interval = setInterval(() => {
            const now = new Date().getTime()
            const distance = targetDate - now

            if (distance < 0) {
                clearInterval(interval)
                setCountdown(null)
                return
            }

            setCountdown({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            })
        }, 1000)

        return () => clearInterval(interval)
    }, [enrolled, session.date, session.time])

    const handleEnroll = () => {
        // API call to enroll
        setEnrolled(true)
    }

    return (
        <section className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-6">
                {/* Hero */}
                <div className="relative h-96 rounded-2xl overflow-hidden mb-8 shadow-xl">
                    <img src={session.coverImage} alt={session.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    
                    <div className="absolute bottom-8 left-8 right-8">
                        <div className="flex items-center gap-3 mb-4">
                            {session.status === 'live' && (
                                <span className="bg-red-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase animate-pulse flex items-center gap-2">
                                    <span className="w-2 h-2 bg-white rounded-full animate-ping" />
                                    LIVE NOW
                                </span>
                            )}
                            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase">
                                {session.category}
                            </span>
                            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-xs font-bold">
                                {session.level}
                            </span>
                        </div>
                        <h1 className="text-4xl font-bold text-white mb-4">{session.title}</h1>
                        <div className="flex items-center gap-4 text-white">
                            <img src={session.instructor.image} alt={session.instructor.name} className="w-12 h-12 rounded-full border-2 border-white" />
                            <div>
                                <p className="text-sm opacity-80">Hosted by</p>
                                <p className="font-semibold">{session.instructor.name}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-8">
                    {/* Main Content */}
                    <div className="flex-1 space-y-6">
                        {/* Countdown - Shows only when enrolled */}
                        {enrolled && countdown && (
                            <div className="bg-primary rounded-2xl p-8 text-secondary shadow-xl">
                                <p className="text-sm font-semibold uppercase tracking-wide mb-4 opacity-90">
                                    Session starts in
                                </p>
                                <div className="grid grid-cols-4 gap-4">
                                    {[
                                        { label: 'Days', value: countdown.days },
                                        { label: 'Hours', value: countdown.hours },
                                        { label: 'Minutes', value: countdown.minutes },
                                        { label: 'Seconds', value: countdown.seconds }
                                    ].map((item) => (
                                        <div key={item.label} className="text-center">
                                            <div className="text-5xl font-bold mb-1">
                                                {String(item.value).padStart(2, '0')}
                                            </div>
                                            <div className="text-sm opacity-80 uppercase tracking-wide">
                                                {item.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-6 bg-white text-accent px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                                    Join Session
                                </button>
                            </div>
                        )}

                        {/* Description */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">About This Session</h2>
                            <p className="text-gray-700 leading-relaxed">{session.description}</p>
                        </div>

                        {/* What You'll Learn */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">What You'll Learn</h2>
                            <div className="grid grid-cols-2 gap-3">
                                {session.whatYouWillLearn.map((item, i) => (
                                    <div key={i} className="flex items-start gap-2">
                                        <span className="text-accent mt-0.5">✓</span>
                                        <span className="text-gray-700 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Topics */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Topics Covered</h2>
                            <div className="flex flex-wrap gap-2">
                                {session.topics.map((topic, i) => (
                                    <span key={i} className="bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
                                        {topic}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Target Audience */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Who Should Attend</h2>
                            <ul className="space-y-2">
                                {session.targetAudience.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                        <span className="text-accent">•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="w-96 shrink-0">
                        <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
                            {/* Price */}
                            <div className="mb-6">
                                <span className="text-5xl font-bold text-gray-900">${session.price}</span>
                            </div>

                            {/* Session Info */}
                            <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                                <div className="flex items-center gap-3">
                                    <CalendarTodayIcon className="text-gray-400" />
                                    <div>
                                        <p className="text-xs text-gray-500">Date</p>
                                        <p className="font-semibold text-gray-900">
                                            {new Date(session.date).toLocaleDateString('en-US', { 
                                                weekday: 'long', 
                                                year: 'numeric', 
                                                month: 'long', 
                                                day: 'numeric' 
                                            })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <AccessTimeIcon className="text-gray-400" />
                                    <div>
                                        <p className="text-xs text-gray-500">Time & Duration</p>
                                        <p className="font-semibold text-gray-900">
                                            {session.time} ({session.duration} minutes)
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <PeopleIcon className="text-gray-400" />
                                    <div>
                                        <p className="text-xs text-gray-500">Participants</p>
                                        <p className="font-semibold text-gray-900">
                                            {session.enrolledCount} / {session.maxParticipants} enrolled
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <VideocamIcon className="text-gray-400" />
                                    <div>
                                        <p className="text-xs text-gray-500">Format</p>
                                        <p className="font-semibold text-gray-900">Live Video Session</p>
                                    </div>
                                </div>
                            </div>

                            {/* Enrollment Progress */}
                            <div className="mb-6">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-600">Spots Remaining</span>
                                    <span className="font-bold text-accent">
                                        {session.maxParticipants - session.enrolledCount}
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                    <div 
                                        className="bg-accent h-full transition-all duration-500"
                                        style={{ width: `${(session.enrolledCount / session.maxParticipants) * 100}%` }}
                                    />
                                </div>
                            </div>

                            {/* CTA */}
                            {!enrolled ? (
                                <button 
                                    onClick={handleEnroll}
                                    className="w-full bg-accent hover:bg-accent/90 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all shadow-md shadow-accent/20 hover:shadow-lg"
                                >
                                    Enroll Now
                                </button>
                            ) : (
                                <div className="text-center py-4 bg-green-50 rounded-xl border-2 border-green-200">
                                    <CheckCircleIcon className="text-green-500 mb-2" sx={{ fontSize: 40 }} />
                                    <p className="font-bold text-green-700">You're Enrolled!</p>
                                    <p className="text-sm text-green-600 mt-1">Check your email for the session link</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LiveSessionDetails
