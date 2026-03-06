"use client"

import { useState, useEffect } from "react"
import { CourseTypes } from "@/types/types"
import Link from "next/link"
import SmallCourse from "@/components/SmallCourse"
import Pagination from "@/components/Pagination"
import { useAuth } from "@/contexts/AuthContext"
import { getCourses } from "@/api/courseService"

const DashCourses = () => {
    const { user } = useAuth()
    const [postnbr, setPostnbr] = useState<number>(9)
    const [coursesList, setCoursesList] = useState<CourseTypes[]>([])
    const [activeCategory, setActiveCategory] = useState<string>("All Category")
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    const [totalCourses, setTotalCourses] = useState<number>(0)
    const [allFetchedCategories, setAllFetchedCategories] = useState<string[]>(["All Category"])

    useEffect(() => {
        const fetchCourses = async () => {
            setIsLoading(true)
            setError(null)
            try {
                const response = await getCourses(1, postnbr)
                if (response?.data) {
                    const mappedCourses: CourseTypes[] = response.data.map((course: any) => ({
                        id: course.uuid,
                        title: course.title,
                        image: course.cover_image || 'https://via.placeholder.com/400x200',
                        description: course.description || '',
                        price: course.price ? `$${course.price}` : 'Free',
                        category: course.domain?.name || "Uncategorized",
                        instructor: course.instructor ? `${course.instructor.first_name || ''} ${course.instructor.last_name || ''}`.trim() : 'Unknown',
                        rating: 0,
                        level: course.level || 'Beginner',
                        duration: course.duration || '0h',
                        language: course.language || 'English',
                        instructorImage: course.instructor?.avatar || 'https://via.placeholder.com/150',
                        createdAt: course.created_at || new Date().toISOString(),
                        updatedAt: course.updated_at || new Date().toISOString(),
                        enrolledStudents: 0,
                        status: course.published ? 'Published' : 'Draft',
                    }))

                    // Extract categories from all mapped courses
                    const uniqueCategories = Array.from(new Set(mappedCourses.map(c => c.category)))
                    setAllFetchedCategories(["All Category", ...uniqueCategories])

                    let filtered = mappedCourses
                    if (activeCategory !== "All Category") {
                        filtered = mappedCourses.filter(course => course.category === activeCategory)
                    }

                    setCoursesList(filtered)
                    if (response.pagination) {
                        setTotalCourses(response.pagination.total)
                    } else {
                        setTotalCourses(mappedCourses.length)
                    }
                }
            } catch (err: any) {
                setError(err.message || 'Failed to fetch courses')
                console.error("Error fetching courses:", err)
            } finally {
                setIsLoading(false)
            }
        }

        fetchCourses()
    }, [postnbr, activeCategory])

    return (
        <section className="px-8 py-6 min-h-screen">
            <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
                        <p className="text-gray-600 mt-1">Create and manage courses in your school.</p>
                    </div>
                    {user?.role === "instructor" && (
                        <Link href="/new-course">
                            <button className="cursor-pointer flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors font-medium">
                                <span className="text-lg">+</span>
                                <span>New Course</span>
                            </button>
                        </Link>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 flex-wrap">
                    {allFetchedCategories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === category
                                    ? "bg-white text-gray-900 shadow-sm"
                                    : "bg-transparent text-gray-600 hover:bg-white/50"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-1 bg-white rounded-lg p-1 shadow-sm">
                    <button
                        onClick={() => setViewMode("grid")}
                        className={`p-2 rounded transition-colors ${viewMode === "grid"
                                ? "bg-gray-100 text-gray-900"
                                : "text-gray-400 hover:text-gray-600"
                            }`}
                        aria-label="Grid view"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                            />
                        </svg>
                    </button>
                    <button
                        onClick={() => setViewMode("list")}
                        className={`p-2 rounded transition-colors ${viewMode === "list"
                                ? "bg-gray-100 text-gray-900"
                                : "text-gray-400 hover:text-gray-600"
                            }`}
                        aria-label="List view"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                </div>
            ) : error ? (
                <div className="text-center py-12">
                    <p className="text-red-500 text-lg">{error}</p>
                </div>
            ) : (
                <>
                    <div className={`grid gap-6 mb-8 ${viewMode === "grid"
                            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                            : "grid-cols-1"
                        }`}>
                        {coursesList.map((course) => (
                            <Link href={`/courses/${course.id}`} key={course.id}>
                                <SmallCourse course={course} />
                            </Link>
                        ))}
                    </div>

                    {coursesList.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">No courses found.</p>
                        </div>
                    )}

                    <Pagination
                        postnbr={postnbr}
                        setPostnbr={setPostnbr}
                        totalnbr={totalCourses}
                    />
                </>
            )}
        </section>
    )
}

export default DashCourses