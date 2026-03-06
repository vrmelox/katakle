"use client"

import { usePathname } from "next/navigation"
import StarIcon from '@mui/icons-material/Star'
import LockIcon from '@mui/icons-material/Lock'
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined'
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined'
import Image from "next/image"
import { useState, useEffect } from "react"
import Link from "next/link"
import { getCourseById, getChaptersByCourse } from "@/api/courseService"

const CourseView = ({ id }: { id: string }) => {
    const pathname = usePathname()
    const [activeTab, setActiveTab] = useState<'overview' | 'curriculum'>('overview')

    const [course, setCourse] = useState<any>(null)
    const [content, setContent] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchCourseData = async () => {
            setIsLoading(true)
            setError(null)
            try {
                const courseData = await getCourseById(id)
                const mappedCourse = {
                    title: courseData.title,
                    image: courseData.cover_image || 'https://via.placeholder.com/800x400',
                    description: courseData.description || '',
                    price: courseData.price || 0,
                    category: courseData.domain?.name || "Uncategorized",
                    instructor: courseData.instructor ? `${courseData.instructor.first_name || ''} ${courseData.instructor.last_name || ''}`.trim() : 'Unknown',
                    instructorImage: courseData.instructor?.avatar || 'https://via.placeholder.com/150',
                    rating: 5,
                    enrolledStudents: 0,
                    whatYouWillLearn: courseData.what_you_will_learn || [],
                    targetAudience: courseData.audiences || [],
                    totalLessons: 0,
                    level: courseData.level || 'Beginner',
                    language: courseData.language || 'English',
                    duration: courseData.duration || '0h',
                    certificateIncluded: false,
                    prerequisites: courseData.prerequisites || [],
                    materials: courseData.materials || []
                }

                const chaptersData = await getChaptersByCourse(id)
                const mappedChapters = chaptersData.map((ch: any) => ({
                    id: ch.uuid,
                    title: ch.title,
                    subChapters: (ch.sub_chapters || []).map((sub: any) => ({
                        id: sub.uuid,
                        title: sub.title,
                        resources: (sub.resources || []).map((res: any) => ({
                            id: res.id,
                            title: res.title,
                            type: res.type
                        }))
                    }))
                }))

                let totalRes = 0;
                mappedChapters.forEach((ch: any) => {
                    ch.subChapters.forEach((sub: any) => {
                        totalRes += sub.resources.length
                    })
                })
                mappedCourse.totalLessons = totalRes;

                setCourse(mappedCourse)
                setContent(mappedChapters)
            } catch (err: any) {
                console.error(err)
                setError(err.message || "Failed to load course details")
            } finally {
                setIsLoading(false)
            }
        }
        fetchCourseData()
    }, [id])

    const getResourceIcon = (type: string) => {
        switch (type) {
            case 'video': return <PlayCircleOutlineIcon className="text-blue-500" fontSize="small" />
            case 'text': return <DescriptionOutlinedIcon className="text-green-500" fontSize="small" />
            case 'image': return <ImageOutlinedIcon className="text-purple-500" fontSize="small" />
            case 'document': return <FolderOpenOutlinedIcon className="text-orange-500" fontSize="small" />
            case 'file': return <FolderOpenOutlinedIcon className="text-orange-500" fontSize="small" />
            default: return null
        }
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-20 min-h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            </div>
        )
    }

    if (error || !course) {
        return (
            <div className="text-center py-12 min-h-screen bg-gray-50">
                <p className="text-red-500 text-lg">{error || "Course not found"}</p>
            </div>
        )
    }

    return (
        <section className="py-8 text-black bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
                {/* Hero Section */}
                <div className="flex gap-8 mb-8">
                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Cover Image with overlay */}
                        <div className="relative h-96 rounded-2xl overflow-hidden mb-6 shadow-lg">
                            <Image
                                src={course.image}
                                alt={course.title}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                            {/* Rating Badge */}
                            <div className="absolute bottom-6 right-6 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
                                <p className="text-xs text-gray-200 font-semibold">
                                    {course.enrolledStudents.toLocaleString()} students
                                </p>
                                <div className="flex items-center mb-1">
                                    {[...Array(course.rating)].map((_, i) => (
                                        <StarIcon key={i} className="text-yellow-400" fontSize="small" />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Instructor */}
                        <div className="flex items-center gap-4 mb-6 -mt-16 relative z-10 ml-6">
                            <div className="relative">
                                <Image
                                    src={course.instructorImage}
                                    alt={course.instructor}
                                    width={120}
                                    height={120}
                                    className="rounded-2xl border-4 border-white shadow-xl"
                                />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Course by</p>
                                <p className="text-xl font-bold text-gray-900">{course.instructor}</p>
                            </div>
                        </div>

                        {/* Title & Description */}
                        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
                            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
                                {course.title}
                            </h1>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {course.description}
                            </p>
                        </div>

                        {/* Tabs */}
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                            <div className="flex border-b border-gray-200">
                                <button
                                    onClick={() => setActiveTab('overview')}
                                    className={`flex-1 px-6 py-4 font-semibold transition-all ${activeTab === 'overview'
                                            ? 'text-accent border-b-2 border-accent bg-accent/5'
                                            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    Overview
                                </button>
                                <button
                                    onClick={() => setActiveTab('curriculum')}
                                    className={`flex-1 px-6 py-4 font-semibold transition-all ${activeTab === 'curriculum'
                                            ? 'text-accent border-b-2 border-accent bg-accent/5'
                                            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    Curriculum
                                </button>
                            </div>

                            <div className="p-6">
                                {activeTab === 'overview' ? (
                                    <div className="space-y-6">
                                        {/* What you'll learn */}
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-3">
                                                What you'll learn
                                            </h3>
                                            <div className="grid grid-cols-2 gap-3">
                                                {course.whatYouWillLearn.map((item, i) => (
                                                    <div key={i} className="flex items-start gap-2">
                                                        <span className="text-accent mt-0.5">✓</span>
                                                        <span className="text-gray-700 text-sm">{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Target Audience */}
                                        <div className="pt-4 border-t">
                                            <h3 className="text-lg font-bold text-gray-900 mb-3">
                                                Who is this course for?
                                            </h3>
                                            <ul className="space-y-2">
                                                {course.targetAudience.map((item, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                                        <span className="text-accent">•</span>
                                                        <span className="text-sm">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {/* Chapter 1 - Unlocked Preview */}
                                        <div className="border border-gray-200 rounded-xl overflow-hidden">
                                            <div className="bg-gradient-to-r from-accent/10 to-purple-50 px-6 py-4 border-b border-gray-200">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="font-bold text-gray-900">
                                                        {content[0].title}
                                                    </h3>
                                                    <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                                                        FREE PREVIEW
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="p-4 space-y-2">
                                                {content[0].subChapters.map((sub) => (
                                                    <div key={sub.id}>
                                                        <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors">
                                                            <PlayCircleOutlineIcon className="text-gray-400" />
                                                            <span className="flex-1 text-sm font-medium text-gray-700">
                                                                {sub.title}
                                                            </span>
                                                            <span className="text-xs text-gray-400">
                                                                {sub.resources.length} resources
                                                            </span>
                                                        </div>
                                                        {/* Resources */}
                                                        <div className="ml-12 mt-1 space-y-1">
                                                            {sub.resources.map((res) => (
                                                                <div key={res.id} className="flex items-center gap-2 px-3 py-1.5 text-xs text-gray-600">
                                                                    {getResourceIcon(res.type)}
                                                                    <span>{res.title}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Locked Chapters */}
                                        {content.slice(1).map((chapter) => (
                                            <div key={chapter.id} className="border border-gray-200 rounded-xl overflow-hidden relative">
                                                {/* Locked Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-gray-100/95 via-gray-50/90 to-white/80 backdrop-blur-sm z-10 flex items-center justify-center">
                                                    <div className="text-center">
                                                        <LockIcon className="text-gray-400 mb-2" sx={{ fontSize: 40 }} />
                                                        <p className="text-sm font-semibold text-gray-600">
                                                            Enroll to unlock
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                                                    <h3 className="font-bold text-gray-900">
                                                        {chapter.title}
                                                    </h3>
                                                </div>
                                                <div className="p-4 space-y-2">
                                                    {chapter.subChapters.map((sub) => (
                                                        <div key={sub.id} className="flex items-center gap-3 px-4 py-2 rounded-lg">
                                                            <PlayCircleOutlineIcon className="text-gray-300" />
                                                            <span className="flex-1 text-sm font-medium text-gray-400">
                                                                {sub.title}
                                                            </span>
                                                            <span className="text-xs text-gray-300">
                                                                {sub.resources.length} resources
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="w-96 shrink-0">
                        <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
                            {/* Price */}
                            <div className="mb-6">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-bold text-gray-900">
                                        ${course.price}
                                    </span>
                                    <span className="text-gray-500 text-sm">USD</span>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Image src="/course-file.png" alt="" width={24} height={24} />
                                    </div>
                                    <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">
                                        Lessons
                                    </p>
                                    <p className="text-xl font-bold text-blue-900">
                                        {course.totalLessons}
                                    </p>
                                </div>
                                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Image src="/course-level.png" alt="" width={24} height={24} />
                                    </div>
                                    <p className="text-xs text-purple-600 font-semibold uppercase tracking-wide">
                                        Level
                                    </p>
                                    <p className="text-lg font-bold text-purple-900">
                                        {course.level}
                                    </p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                                {[
                                    { icon: '/course-student.png', label: 'Students', value: course.enrolledStudents.toLocaleString() },
                                    { icon: '/course-language.png', label: 'Language', value: course.language },
                                    { icon: '/course-duration.png', label: 'Duration', value: course.duration },
                                    { icon: '/course-certificate.png', label: 'Certificate', value: course.certificateIncluded ? 'Included' : 'Not Included' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <Image src={item.icon} alt={item.label} width={20} height={20} className="opacity-70" />
                                        <span className="text-sm text-gray-600">
                                            {item.label}: <span className="font-semibold text-gray-900">{item.value}</span>
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Buttons */}
                            <div className="space-y-3 mb-6">
                                <button className="cursor-pointer w-full bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-md shadow-accent/20 hover:shadow-lg">
                                    <Link href={`/courses/${id}/chapter/1`}>
                                        Enroll Now
                                    </Link>
                                </button>
                                <button className="cursor-pointer w-full bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold transition-all">
                                    Add to Cart
                                </button>
                            </div>

                            {/* Prerequisites */}
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                                        Prerequisites
                                    </h4>
                                    <ul className="space-y-1.5">
                                        {course.prerequisites.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                                <span className="text-accent text-xs mt-0.5">✓</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                                        Materials
                                    </h4>
                                    <ul className="space-y-1.5">
                                        {course.materials.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                                <span className="text-accent text-xs mt-0.5">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CourseView