"use client"

import { CourseTypes } from "@/types/types"
import Image from "next/image"
import VisibilityIcon from '@mui/icons-material/Visibility'
import EditIcon from '@mui/icons-material/Edit'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import PeopleIcon from '@mui/icons-material/People'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import SchoolIcon from '@mui/icons-material/School'

export default function SmallCourse({ course }: { course: CourseTypes }) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        })
    }

    return (
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group border border-gray-100">
            {/* Cover Image */}
            <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                    <span className="bg-white/95 backdrop-blur-sm font-semibold text-gray-800 text-xs rounded-lg px-3 py-1.5 shadow-md">
                        {course.category}
                    </span>
                </div>

                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                    <span className={`font-bold text-xs px-3 py-1.5 rounded-lg shadow-md backdrop-blur-sm ${
                        course.status === 'Published'
                            ? 'bg-green-500/90 text-white'
                            : course.status === 'Draft'
                            ? 'bg-yellow-500/90 text-white'
                            : 'bg-red-500/90 text-white'
                    }`}>
                        {course.status}
                    </span>
                </div>

                {/* Quick Actions - Show on hover */}
                <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                        className="bg-white/95 backdrop-blur-sm p-2 rounded-sm hover:bg-accent hover:text-white transition-colors text-black shadow-md"
                        title="View"
                    >
                        <VisibilityIcon sx={{ fontSize: 18 }} />
                    </button>
                    <button
                        className="bg-white/95 backdrop-blur-sm p-2 rounded-sm hover:bg-blue-500 hover:text-white transition-colors text-black shadow-md"
                        title="Edit"
                    >
                        <EditIcon sx={{ fontSize: 18 }} />
                    </button>
                    <button
                        className="bg-white/95 backdrop-blur-sm text-red-500 p-2 rounded-sm hover:bg-red-500 hover:text-white transition-colors shadow-md"
                        title="Delete"
                    >
                        <DeleteOutlineIcon sx={{ fontSize: 18 }} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-2 min-h-[3.5rem] group-hover:text-accent transition-colors">
                    {course.title}
                </h3>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-px bg-gray-200 rounded-xl overflow-hidden mb-4">
                    <div className="bg-gray-50 px-3 py-3 hover:bg-accent/5 transition-colors">
                        <div className="flex items-center gap-1 mb-1">
                            <PeopleIcon sx={{ fontSize: 14 }} className="text-gray-400" />
                            <h4 className="text-xs text-gray-500 font-medium">Students</h4>
                        </div>
                        <p className="text-sm font-bold text-gray-900">{course.enrolledStudents || 0}</p>
                    </div>

                    <div className="bg-gray-50 px-3 py-3 hover:bg-accent/5 transition-colors">
                        <div className="flex items-center gap-1 mb-1">
                            <SchoolIcon sx={{ fontSize: 14 }} className="text-gray-400" />
                            <h4 className="text-xs text-gray-500 font-medium">Level</h4>
                        </div>
                        <p className="text-sm font-bold text-green-600">
                            {course.level}
                        </p>
                    </div>

                    <div className="bg-gray-50 px-3 py-3 hover:bg-accent/5 transition-colors">
                        <div className="flex items-center gap-1 mb-1">
                            <TrendingUpIcon sx={{ fontSize: 14 }} className="text-gray-400" />
                            <h4 className="text-xs text-gray-500 font-medium">Rating</h4>
                        </div>
                        <p className="text-sm font-bold text-yellow-600">
                            {course.rating || 0} ★
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="text-xs text-gray-500">
                        Created {formatDate(course.createdAt)}
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-primary">
                            {course.price}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    )
}