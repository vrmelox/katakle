"use client"

import { Simule } from "@/data/simule"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked'
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined'
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import { Chapter, SubChapter, Resource } from "@/types/types"

interface Progress {
    completedResources: Set<string>
    currentChapterId: string
    currentSubChapterId: string
    currentResourceId: string
}

const ChapterViewer = ({ courseId }: { courseId: string }) => {
    const pathname = usePathname()
    const content = Simule[0].sampleContent
    const courseDetails = Simule[0].courseDetails

    const [progress, setProgress] = useState<Progress>({
        completedResources: new Set(),
        currentChapterId: content[0].id,
        currentSubChapterId: content[0].subChapters[0].id,
        currentResourceId: content[0].subChapters[0].resources[0].id,
    })

    const [sidebarOpen, setSidebarOpen] = useState(true)

    // Get current resource
    const getCurrentResource = () => {
        for (const chapter of content) {
            for (const subChapter of chapter.subChapters) {
                const resource = subChapter.resources.find(r => r.id === progress.currentResourceId)
                if (resource) return { chapter, subChapter, resource }
            }
        }
        return null
    }

    const current = getCurrentResource()

    // Mark resource as complete and move to next
    const completeAndNext = () => {
        if (!current) return

        // Mark current as complete
        const newCompleted = new Set(progress.completedResources)
        newCompleted.add(progress.currentResourceId)

        // Find next resource
        let found = false
        let nextResourceId = ''
        let nextSubChapterId = ''
        let nextChapterId = ''

        outerLoop: for (const chapter of content) {
            for (const subChapter of chapter.subChapters) {
                for (const resource of subChapter.resources) {
                    if (found) {
                        nextResourceId = resource.id
                        nextSubChapterId = subChapter.id
                        nextChapterId = chapter.id
                        break outerLoop
                    }
                    if (resource.id === progress.currentResourceId) {
                        found = true
                    }
                }
            }
        }

        if (nextResourceId) {
            setProgress({
                completedResources: newCompleted,
                currentChapterId: nextChapterId,
                currentSubChapterId: nextSubChapterId,
                currentResourceId: nextResourceId,
            })
        } else {
            // Course completed
            setProgress({
                ...progress,
                completedResources: newCompleted,
            })
        }
    }

    // Navigate to specific resource
    const navigateTo = (chapterId: string, subChapterId: string, resourceId: string) => {
        setProgress({
            ...progress,
            currentChapterId: chapterId,
            currentSubChapterId: subChapterId,
            currentResourceId: resourceId,
        })
    }

    // Calculate progress percentage
    const totalResources = content.reduce((acc, ch) => 
        acc + ch.subChapters.reduce((subAcc, sub) => subAcc + sub.resources.length, 0), 0
    )
    const completedCount = progress.completedResources.size
    const progressPercentage = Math.round((completedCount / totalResources) * 100)

    const getResourceIcon = (type: string, size: "small" | "medium" = "small") => {
        const props = { fontSize: size, className: "shrink-0" }
        switch(type) {
            case 'video': return <PlayCircleOutlineIcon {...props} sx={{ color: '#3b82f6' }} />
            case 'text': return <DescriptionOutlinedIcon {...props} sx={{ color: '#10b981' }} />
            case 'image': return <ImageOutlinedIcon {...props} sx={{ color: '#a855f7' }} />
            case 'file': return <FolderOpenOutlinedIcon {...props} sx={{ color: '#f59e0b' }} />
            default: return null
        }
    }

    const renderResourceContent = (resource: Resource) => {
    if (resource.type === 'video') {
        return (
            <div className="w-full">
                {/* Wrapper avec aspect ratio 16:9 */}
                <div className="relative w-full pt-[56.25%] bg-black rounded-xl overflow-hidden shadow-lg">
                    <div 
                        dangerouslySetInnerHTML={{ __html: resource.content }} 
                        className="absolute inset-0 w-full h-full [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
                    />
                </div>
            </div>
        )
    }

    if (resource.type === 'text') {
        return (
            <div className="bg-white rounded-xl p-8 shadow-sm max-w-4xl">
                <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap break-words">
                    {resource.content}
                </p>
            </div>
        )
    }

    if (resource.type === 'image') {
        return (
            <div className="bg-white rounded-xl overflow-hidden shadow-sm max-w-4xl">
                <img 
                    src={resource.content} 
                    alt={resource.title}
                    className="w-full h-auto object-contain max-h-[600px]"
                />
            </div>
        )
    }

    if (resource.type === 'file') {
        return (
            <div className="bg-white rounded-xl p-8 shadow-sm text-center max-w-md mx-auto">
                <FolderOpenOutlinedIcon sx={{ fontSize: 60 }} className="text-orange-400 mb-4" />
                <p className="text-gray-600 mb-4">Download the course material</p>
                <a 
                    href={resource.content}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-accent text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                    Download File
                </a>
            </div>
        )
    }

        return null
    }

    if (!current) return <div>Loading...</div>

    return (
        <section className="min-h-screen bg-gray-50 flex m-4 w-full">
            {/* Sidebar - Course Outline */}
            <aside className={`${sidebarOpen ? 'w-96' : 'w-0'} transition-all duration-300 bg-white border-r border-gray-200 overflow-hidden flex flex-col`}>
                {/* Header */}
                <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-bold text-gray-900 text-lg">Course Content</h2>
                        <button 
                            onClick={() => setSidebarOpen(false)}
                            className="lg:hidden text-gray-400 hover:text-gray-600"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Progress Bar */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600 font-medium">Your Progress</span>
                            <span className="text-sm font-bold text-accent">{progressPercentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div 
                                className="bg-accent h-full transition-all duration-500 rounded-full"
                                style={{ width: `${progressPercentage}%` }}
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            {completedCount} of {totalResources} lessons completed
                        </p>
                    </div>
                </div>

                {/* Chapters List */}
                <div className="flex-1 overflow-y-auto ">
                    {content.map((chapter, chIndex) => {
                        const chapterCompleted = chapter.subChapters.every(sub =>
                            sub.resources.every(res => progress.completedResources.has(res.id))
                        )

                        return (
                            <div key={chapter.id} className="border-b border-gray-100">
                                {/* Chapter Header */}
                                <div className="px-6 py-4 bg-gray-50">
                                    <div className="flex items-center gap-3">
                                        {chapterCompleted ? (
                                            <CheckCircleIcon className="text-green-500" fontSize="small" />
                                        ) : (
                                            <RadioButtonUncheckedIcon className="text-gray-300" fontSize="small" />
                                        )}
                                        <span className="text-xs font-bold text-gray-400">
                                            CHAPTER {chIndex + 1}
                                        </span>
                                    </div>
                                    <h3 className="font-semibold text-gray-900 mt-1 ml-8">
                                        {chapter.title}
                                    </h3>
                                </div>

                                {/* Sub-chapters */}
                                <div>
                                    {chapter.subChapters.map((subChapter) => {
                                        const subChapterCompleted = subChapter.resources.every(res =>
                                            progress.completedResources.has(res.id)
                                        )

                                        return (
                                            <div key={subChapter.id}>
                                                <div className="px-6 py-2 bg-gray-50/50">
                                                    <div className="flex items-center gap-2">
                                                        {subChapterCompleted ? (
                                                            <CheckCircleIcon sx={{ fontSize: 16 }} className="text-green-500" />
                                                        ) : (
                                                            <RadioButtonUncheckedIcon sx={{ fontSize: 16 }} className="text-gray-300" />
                                                        )}
                                                        <span className="text-sm font-medium text-gray-700">
                                                            {subChapter.title}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Resources */}
                                                <div className="ml-6">
                                                    {subChapter.resources.map((resource) => {
                                                        const isActive = resource.id === progress.currentResourceId
                                                        const isCompleted = progress.completedResources.has(resource.id)

                                                        return (
                                                            <button
                                                                key={resource.id}
                                                                onClick={() => navigateTo(chapter.id, subChapter.id, resource.id)}
                                                                className={`w-full flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition-colors border-l-4 ${
                                                                    isActive 
                                                                        ? 'border-accent bg-accent/5' 
                                                                        : 'border-transparent'
                                                                }`}
                                                            >
                                                                {isCompleted ? (
                                                                    <CheckCircleIcon sx={{ fontSize: 18 }} className="text-green-500" />
                                                                ) : (
                                                                    getResourceIcon(resource.type, "small")
                                                                )}
                                                                <span className={`flex-1 text-left text-sm ${
                                                                    isActive ? 'font-semibold text-accent' : 'text-gray-600'
                                                                }`}>
                                                                    {resource.title}
                                                                </span>
                                                            </button>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col m-4">
                {/* Top Bar */}
                <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {!sidebarOpen && (
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                <MenuBookIcon />
                            </button>
                        )}
                        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                            <ArrowBackIcon fontSize="small" />
                            <span className="font-medium text-sm">Back to Course</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">
                            {current.chapter.title}
                        </span>
                        <span className="text-gray-300">•</span>
                        <span className="text-sm font-semibold text-gray-900">
                            {current.subChapter.title}
                        </span>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto bg-gray-50 p-8">
                    <div className="max-w-6xl mx-auto">
                        {/* Resource Header */}
                        <div className="mb-6">
                            <div className="flex items-center gap-3 mb-3">
                                {getResourceIcon(current.resource.type, "medium")}
                                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                                    {current.resource.type}
                                </span>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                {current.resource.title}
                            </h1>
                        </div>

                        {/* Resource Content */}
                        <div className="mb-8">
                            {renderResourceContent(current.resource)}
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                            <div>
                                {!progress.completedResources.has(current.resource.id) && (
                                    <button
                                        onClick={() => {
                                            const newCompleted = new Set(progress.completedResources)
                                            newCompleted.add(current.resource.id)
                                            setProgress({ ...progress, completedResources: newCompleted })
                                        }}
                                        className="text-sm text-accent hover:underline font-medium"
                                    >
                                        Mark as complete
                                    </button>
                                )}
                            </div>

                            <button
                                onClick={completeAndNext}
                                className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-md shadow-accent/20 hover:shadow-lg flex items-center gap-2"
                            >
                                <span>Complete & Continue</span>
                                <span>→</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </section>
    )
}

export default ChapterViewer