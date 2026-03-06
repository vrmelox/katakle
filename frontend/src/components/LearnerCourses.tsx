"use client"

import Image from "next/image"
import Link from "next/link"
import PlayArrowIcon from "@mui/icons-material/PlayArrow"
import ReplayIcon from "@mui/icons-material/Replay"
import StarIcon from "@mui/icons-material/Star"
import AccessTimeIcon from "@mui/icons-material/AccessTime"

type CourseStatus = "in_progress" | "completed" | "not_started"

interface EnrolledCourse {
    id: string
    title: string
    image: string
    instructor: string
    progress: number
    status: CourseStatus
    rating: number
    totalHours: number
    lastActivity: string
}

const courses: EnrolledCourse[] = [
    {
        id: "1",
        title: "Complete React Masterclass 2024",
        image: "/entre-passion.jpg",
        instructor: "Sarah Johnson",
        progress: 68,
        status: "in_progress",
        rating: 4.9,
        totalHours: 24,
        lastActivity: "Hier",
    },
    {
        id: "2",
        title: "Web Design Pro: From Zero to Hero",
        image: "/entre-passion.jpg",
        instructor: "Marc Agani",
        progress: 100,
        status: "completed",
        rating: 4.7,
        totalHours: 18,
        lastActivity: "3 days ago",
    },
    {
        id: "3",
        title: "Python Basics for Beginners",
        image: "/entre-passion.jpg",
        instructor: "Lena Schmidt",
        progress: 15,
        status: "in_progress",
        rating: 4.8,
        totalHours: 12,
        lastActivity: "1 week ago",
    },
    {
        id: "4",
        title: "Advanced TypeScript Patterns",
        image: "/entre-passion.jpg",
        instructor: "Tonali Rivera",
        progress: 0,
        status: "not_started",
        rating: 4.6,
        totalHours: 20,
        lastActivity: "—",
    },
]

const statusConfig: Record<CourseStatus, { label: string; className: string }> = {
    in_progress: {
        label: "In progress",
        className: "bg-blue-100 text-blue-700 border-blue-200",
    },
    completed: {
        label: "Completed",
        className: "bg-green-100 text-green-700 border-green-200",
    },
    not_started: {
        label: "Non commencé",
        className: "bg-gray-100 text-gray-600 border-gray-200",
    },
}

const LearnerCourses = () => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-bold text-gray-900">My courses</h2>
                    <p className="text-sm text-gray-500">Track your progress and continue learning</p>
                </div>
                <Link href="/my-learning" className="text-sm font-semibold text-accent hover:underline">
                    See all
                </Link>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-100">
                            {["Courses", "Status", "Progress", "Note", "Duration", "Last activity", "Action"].map((h) => (
                                <th
                                    key={h}
                                    className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider"
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map((course, index) => {
                            const { label, className } = statusConfig[course.status]
                            return (
                                <tr
                                    key={course.id}
                                    className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${index === courses.length - 1 ? "border-0" : ""
                                        }`}
                                >
                                    {/* Course */}
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0">
                                                <Image src={course.image} alt={course.title} fill className="object-cover" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-semibold text-gray-900 text-sm truncate max-w-[200px]">
                                                    {course.title}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-0.5">by {course.instructor}</p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Status */}
                                    <td className="py-4 px-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${className}`}>
                                            {label}
                                        </span>
                                    </td>

                                    {/* Progress */}
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-2 min-w-[120px]">
                                            <div className="w-24 bg-gray-200 rounded-full h-2 overflow-hidden">
                                                <div
                                                    className="h-full rounded-full transition-all duration-300"
                                                    style={{
                                                        width: `${course.progress}%`,
                                                        backgroundColor:
                                                            course.progress === 100 ? "#2D5F3F" : "#0080FF",
                                                    }}
                                                />
                                            </div>
                                            <span className="text-xs font-semibold text-gray-600 min-w-[35px]">
                                                {course.progress}%
                                            </span>
                                        </div>
                                    </td>

                                    {/* Rating */}
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-1">
                                            <StarIcon sx={{ fontSize: 16 }} className="text-yellow-400" />
                                            <span className="font-semibold text-gray-900 text-sm">{course.rating}</span>
                                        </div>
                                    </td>

                                    {/* Duration */}
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-1 text-gray-600">
                                            <AccessTimeIcon sx={{ fontSize: 15 }} />
                                            <span className="text-sm">{course.totalHours}h</span>
                                        </div>
                                    </td>

                                    {/* Last activity */}
                                    <td className="py-4 px-4">
                                        <span className="text-sm text-gray-500">{course.lastActivity}</span>
                                    </td>

                                    {/* Action */}
                                    <td className="py-4 px-4">
                                        {course.status === "completed" ? (
                                            <Link
                                                href={`/courses/${course.id}`}
                                                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                                            >
                                                <ReplayIcon sx={{ fontSize: 16 }} />
                                                Review
                                            </Link>
                                        ) : (
                                            <Link
                                                href={`/courses/${course.id}`}
                                                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                                            >
                                                <PlayArrowIcon sx={{ fontSize: 16 }} />
                                                {course.status === "not_started" ? "Commencer" : "Continuer"}
                                            </Link>
                                        )}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default LearnerCourses
