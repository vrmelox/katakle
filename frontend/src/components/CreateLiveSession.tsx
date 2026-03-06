// ============================
// 1. CREATE LIVE SESSION PAGE
// ============================

"use client"

import { useState } from "react"
import Image from "next/image"
import VideocamIcon from '@mui/icons-material/Videocam'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import PeopleIcon from '@mui/icons-material/People'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'

const CreateLiveSession = () => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        liveLink: "",
        date: "",
        time: "",
        duration: "60",
        maxParticipants: "",
        price: "",
        level: "",
        category: "",
        language: "English",
        coverImage: null as File | null,
        topics: [] as string[],
    })

    const [currentTopic, setCurrentTopic] = useState("")
    const [imagePreview, setImagePreview] = useState<string | null>(null)

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setFormData({ ...formData, coverImage: file })
            const reader = new FileReader()
            reader.onloadend = () => setImagePreview(reader.result as string)
            reader.readAsDataURL(file)
        }
    }

    const addTopic = () => {
        if (currentTopic.trim()) {
            setFormData({ ...formData, topics: [...formData.topics, currentTopic.trim()] })
            setCurrentTopic("")
        }
    }

    const removeTopic = (index: number) => {
        setFormData({ ...formData, topics: formData.topics.filter((_, i) => i !== index) })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Live session data:", formData)
        // API call here
    }

    return (
        <section className="min-h-screen py-8 px-6 text-black">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Live Session</h1>
                    <p className="text-gray-600">Schedule a live video session with your students</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Cover Image */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                            Cover Image
                        </label>
                        {!imagePreview ? (
                            <label className="group border-2 border-dashed border-gray-200 hover:border-accent rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-accent/5">
                                <VideocamIcon sx={{ fontSize: 48 }} className="text-gray-300 group-hover:text-accent mb-3" />
                                <span className="text-sm font-semibold text-gray-500 group-hover:text-accent">
                                    Upload session cover
                                </span>
                                <span className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB (16:9 recommended)</span>
                                <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                            </label>
                        ) : (
                            <div className="relative rounded-xl overflow-hidden h-64">
                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setImagePreview(null)
                                        setFormData({ ...formData, coverImage: null })
                                    }}
                                    className="absolute top-4 right-4 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors"
                                >
                                    ✕
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Basic Info */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                                Session Title
                            </label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="e.g., Live Q&A: Building Your First Startup"
                                className="w-full border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 outline-none transition-colors"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                                Live link
                            </label>
                            <input
                                type="text"
                                value={formData.liveLink}
                                onChange={(e) => setFormData({ ...formData, liveLink: e.target.value })}
                                placeholder="https://meet.google.com/xyz-abcd-efg (It will be visible to students 10 minutes before the session)"
                                className="w-full border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 outline-none transition-colors"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                                Full Description
                            </label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Describe what participants will learn and discuss..."
                                rows={6}
                                className="w-full border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 outline-none transition-colors resize-none"
                                required
                            />
                        </div>
                    </div>

                    {/* Schedule */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
                            Schedule
                        </h3>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-2">Date</label>
                                <div className="relative">
                                    <CalendarTodayIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fontSize="small" />
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full border-2 border-gray-200 focus:border-accent rounded-xl pl-10 pr-4 py-3 outline-none transition-colors"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-2">Time</label>
                                <div className="relative">
                                    <AccessTimeIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fontSize="small" />
                                    <input
                                        type="time"
                                        value={formData.time}
                                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                        className="w-full border-2 border-gray-200 focus:border-accent rounded-xl pl-10 pr-4 py-3 outline-none transition-colors"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-2">Duration (min)</label>
                                <select
                                    value={formData.duration}
                                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                    className="w-full border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 outline-none transition-colors"
                                >
                                    <option value="30">30 minutes</option>
                                    <option value="60">1 hour</option>
                                    <option value="90">1.5 hours</option>
                                    <option value="120">2 hours</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Session Details */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
                            Session Details
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-2">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 outline-none transition-colors"
                                    required
                                >
                                    <option value="">Select category</option>
                                    <option value="Development">Development</option>
                                    <option value="Design">Design</option>
                                    <option value="Business">Business</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Entrepreneurship">Entrepreneurship</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-2">Level</label>
                                <select
                                    value={formData.level}
                                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                                    className="w-full border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 outline-none transition-colors"
                                    required
                                >
                                    <option value="">Select level</option>
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                    <option value="All Levels">All Levels</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-2">Language</label>
                                <select
                                    value={formData.language}
                                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                                    className="w-full border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 outline-none transition-colors"
                                >
                                    <option value="English">English</option>
                                    <option value="French">French</option>
                                    <option value="Spanish">Spanish</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-2">Max Participants</label>
                                <div className="relative">
                                    <PeopleIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fontSize="small" />
                                    <input
                                        type="number"
                                        value={formData.maxParticipants}
                                        onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })}
                                        placeholder="e.g., 50"
                                        className="w-full border-2 border-gray-200 focus:border-accent rounded-xl pl-10 pr-4 py-3 outline-none transition-colors"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Topics */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
                            Topics Covered
                        </h3>
                        <div className="flex gap-2 mb-3">
                            <input
                                type="text"
                                value={currentTopic}
                                onChange={(e) => setCurrentTopic(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTopic())}
                                placeholder="Add a topic (press Enter)"
                                className="flex-1 border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-2 outline-none transition-colors"
                            />
                            <button
                                type="button"
                                onClick={addTopic}
                                className="px-4 py-2 bg-accent text-white rounded-xl font-semibold hover:opacity-90"
                            >
                                Add
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {formData.topics.map((topic, i) => (
                                <div key={i} className="flex items-center gap-2 bg-accent/10 text-accent px-3 py-1.5 rounded-full text-sm font-medium">
                                    <span>{topic}</span>
                                    <button
                                        type="button"
                                        onClick={() => removeTopic(i)}
                                        className="hover:text-red-500"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pricing */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
                            Pricing
                        </h3>
                        <div className="max-w-xs">
                            <label className="block text-xs font-medium text-gray-500 mb-2">Session Price</label>
                            <div className="relative">
                                <AttachMoneyIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fontSize="small" />
                                <input
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    placeholder="0.00"
                                    step="0.01"
                                    className="w-full border-2 border-gray-200 focus:border-accent rounded-xl pl-10 pr-4 py-3 outline-none transition-colors"
                                    required
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Leave at 0 for a free session</p>
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 transition-colors"
                        >
                            Save as Draft
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-3 bg-accent text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-md shadow-accent/20"
                        >
                            Schedule Session
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default CreateLiveSession