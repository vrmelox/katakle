"use client";

import { courses } from "@/data/courses";
import CourseFormat from "@/components/CourseFormat";
import { useState, useMemo } from "react";
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

export default function CoursesPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedLevel, setSelectedLevel] = useState("All");

    // Extract unique categories and levels
    const categories = ["All", ...Array.from(new Set(courses.map(course => course.category))).sort()];
    const levels = ["All", ...Array.from(new Set(courses.map(course => course.level))).sort()];

    // Filter courses logic
    const filteredCourses = useMemo(() => {
        return courses.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
            const matchesLevel = selectedLevel === "All" || course.level === selectedLevel;

            return matchesSearch && matchesCategory && matchesLevel;
        });
    }, [searchTerm, selectedCategory, selectedLevel]);

    return (
        <div className="container mx-auto px-8 py-12 text-black">
            <div className="text-center space-y-6 mb-12">
                <h1 className="font-extrabold text-4xl md:text-5xl leading-tight">
                    Explore Our <span className="text-accent">Courses</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Transform your career with our comprehensive curriculum taught by industry experts.
                </p>
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 mb-12">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">

                    {/* Search Input */}
                    <div className="relative w-full md:w-1/3">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon className="text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search courses..."
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FilterListIcon className="text-gray-400" />
                            </div>
                            <select
                                className="pl-10 pr-8 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent cursor-pointer appearance-none min-w-[180px]"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="All">All Categories</option>
                                {categories.filter(c => c !== "All").map(category => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                            {/* Custom arrow could go here but default select arrow is fine for now, or use CSS appearance-none and add custom SVG */}
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>

                        <div className="relative">
                            <select
                                className="px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent cursor-pointer appearance-none min-w-[140px]"
                                value={selectedLevel}
                                onChange={(e) => setSelectedLevel(e.target.value)}
                            >
                                <option value="All">All Levels</option>
                                {levels.filter(l => l !== "All").map(level => (
                                    <option key={level} value={level}>{level}</option>
                                ))}
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Active Filters Summary (Optional but nice) */}
                {(selectedCategory !== "All" || selectedLevel !== "All" || searchTerm) && (
                    <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
                        <span>Showing {filteredCourses.length} results</span>
                        {(selectedCategory !== "All" || selectedLevel !== "All" || searchTerm) && (
                            <button
                                onClick={() => {
                                    setSearchTerm("");
                                    setSelectedCategory("All");
                                    setSelectedLevel("All");
                                }}
                                className="text-accent hover:underline ml-2 font-medium"
                            >
                                Clear all filters
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Results */}
            {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => (
                        <CourseFormat key={course.id} course={course} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-3xl">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">No courses found</h3>
                    <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
                </div>
            )}
        </div>
    );
}
