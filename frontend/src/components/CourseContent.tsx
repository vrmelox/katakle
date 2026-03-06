"use client"
import { useState } from "react"
import { Resource, SubChapter, Chapter, ResourceType } from "@/types/types"
import { useNewCourse } from "@/contexts/NewCourseContext"
import * as courseService from "@/api/courseService"

// ============================
// RESOURCE FORM
// ============================
const ResourceForm = ({
    resource,
    onContentChange,
}: {
    resource: Resource
    onContentChange: (patch: Partial<Resource>) => void
}) => {
    const [uploadedFile, setUploadedFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [preview, setPreview] = useState<string | null>(null)

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setUploading(true)
        await new Promise(resolve => setTimeout(resolve, 1000))
        setUploadedFile(file)
        setUploading(false)
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onloadend = () => setPreview(reader.result as string)
        reader.readAsDataURL(file)
    }

    if (resource.type === "video") return (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Video URL</label>
            <input
                type="text"
                placeholder="https://youtube.com/watch?v=..."
                defaultValue={resource.content}
                onChange={(e) => onContentChange({ content: e.target.value })}
                className="border-2 border-gray-200 focus:border-accent rounded-lg px-3 py-2 text-sm outline-none transition-colors"
            />
        </div>
    )

    if (resource.type === "text") return (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Content</label>
            <textarea
                placeholder="Write your content here..."
                defaultValue={resource.content}
                onChange={(e) => onContentChange({ content: e.target.value })}
                className="border-2 border-gray-200 focus:border-accent rounded-lg px-3 py-2 text-sm outline-none transition-colors resize-none h-28"
            />
        </div>
    )

    if (resource.type === "image") return (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Image</label>
            {!preview ? (
                <label className="group border-2 border-dashed border-gray-200 hover:border-accent rounded-lg h-32 flex flex-col items-center justify-center cursor-pointer transition-colors hover:bg-accent/5">
                    <span className="text-2xl mb-2">□</span>
                    <p className="text-sm font-semibold text-gray-500 group-hover:text-accent">Click to upload</p>
                    <p className="text-xs text-gray-400">PNG, JPG up to 5MB</p>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                </label>
            ) : (
                <div className="relative border-2 border-gray-200 rounded-lg overflow-hidden">
                    <img src={preview} alt="Preview" className="w-full h-32 object-cover" />
                    <button
                        onClick={() => setPreview(null)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                        ✕
                    </button>
                </div>
            )}
        </div>
    )

    if (resource.type === "file") return (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">File</label>
            {!uploadedFile && !uploading && (
                <label className="group border-2 border-dashed border-gray-200 hover:border-accent rounded-lg px-4 py-4 flex items-center gap-3 cursor-pointer transition-colors hover:bg-accent/5">
                    <span className="text-lg">↗</span>
                    <div>
                        <p className="text-sm font-semibold text-gray-500 group-hover:text-accent transition-colors">Click to upload</p>
                        <p className="text-xs text-gray-400">PDF, DOCX, ZIP up to 50MB</p>
                    </div>
                    <input type="file" className="hidden" onChange={handleFileChange} />
                </label>
            )}
            {uploading && (
                <div className="border-2 border-accent rounded-lg px-4 py-4 bg-accent/5">
                    <div className="flex items-center gap-3">
                        <div className="animate-spin w-4 h-4 border-2 border-accent border-t-transparent rounded-full" />
                        <span className="text-sm font-semibold text-accent">Uploading...</span>
                    </div>
                </div>
            )}
            {uploadedFile && !uploading && (
                <div className="border-2 border-green-200 rounded-lg px-4 py-4 bg-green-50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="text-green-600">✓</span>
                            <div>
                                <p className="text-sm font-semibold text-green-700">{uploadedFile.name}</p>
                                <p className="text-xs text-green-600">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setUploadedFile(null)}
                            className="text-green-400 hover:text-red-500 transition-colors"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </div>
    )

    return null
}

// ============================
// RESOURCE ITEM
// ============================
const ResourceItem = ({
    resource,
    subChapterUuid,
    onDelete,
    onUpdate,
}: {
    resource: Resource
    subChapterUuid?: string
    onDelete: () => void
    onUpdate: (updated: Resource) => void
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const [saving, setSaving] = useState(false)

    const colors: Record<ResourceType, string> = {
        video: "bg-blue-50 border-blue-100 text-blue-700",
        text: "bg-green-50 border-green-100 text-green-700",
        file: "bg-orange-50 border-orange-100 text-orange-700",
        image: "bg-purple-50 border-purple-100 text-purple-700",
    }

    const icons: Record<ResourceType, string> = {
        video: "▶",
        text: "≡",
        file: "↗",
        image: "◻",
    }

    // Save resource to backend when title is set and sub-chapter exists
    const handleSave = async () => {
        if (!subChapterUuid || !resource.title || resource.backendId) return
        try {
            setSaving(true)
            const created = await courseService.createResource(subChapterUuid, {
                title: resource.title,
                type: resource.type as courseService.ResourceType,
                url: resource.content || undefined,
                order_number: resource.order,
            })
            onUpdate({ ...resource, backendId: created.id })
        } catch (e) {
            console.error("Failed to save resource", e)
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className={`border rounded-lg overflow-hidden ${isOpen ? "border-gray-300" : "border-gray-200"}`}>
            <div
                className="flex items-center gap-3 px-4 py-2.5 bg-white cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${colors[resource.type]}`}>
                    {icons[resource.type]} {resource.type}
                </span>
                <span className="text-sm font-medium text-gray-700 flex-1">
                    {resource.title || <span className="text-gray-400 italic">No title</span>}
                </span>
                {resource.backendId && <span className="text-xs text-green-500">✓ saved</span>}
                {saving && <span className="text-xs text-accent animate-pulse">saving...</span>}
                <button
                    onClick={(e) => { e.stopPropagation(); onDelete() }}
                    className="text-gray-300 hover:text-red-400 transition-colors text-xs px-1"
                >
                    ✕
                </button>
                <span className="text-gray-400 text-xs">{isOpen ? "▲" : "▼"}</span>
            </div>

            {isOpen && (
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                    <div className="flex flex-col gap-1.5 mb-3">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                defaultValue={resource.title}
                                placeholder="Optional title..."
                                onChange={(e) => onUpdate({ ...resource, title: e.target.value })}
                                className="flex-1 border-2 border-gray-200 focus:border-accent rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                            />
                            {!resource.backendId && subChapterUuid && (
                                <button
                                    onClick={handleSave}
                                    disabled={saving || !resource.title}
                                    className="px-3 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90 disabled:opacity-40 transition"
                                >
                                    Save
                                </button>
                            )}
                        </div>
                    </div>
                    <ResourceForm
                        resource={resource}
                        onContentChange={(patch) => onUpdate({ ...resource, ...patch })}
                    />
                </div>
            )}
        </div>
    )
}

// ============================
// ADD RESOURCE BAR
// ============================
const AddResourceBar = ({ onAdd }: { onAdd: (type: ResourceType) => void }) => {
    const types: { type: ResourceType; icon: string; label: string }[] = [
        { type: "video", icon: "▶", label: "Video" },
        { type: "text", icon: "≡", label: "Text" },
        { type: "file", icon: "↗", label: "File" },
        { type: "image", icon: "◻", label: "Image" },
    ]

    return (
        <div className="flex items-center gap-2 pt-1">
            <span className="text-xs text-gray-400 font-medium">Add :</span>
            {types.map((t) => (
                <button
                    key={t.type}
                    onClick={() => onAdd(t.type)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-dashed border-gray-200 hover:border-accent hover:text-accent hover:bg-accent/5 text-gray-500 text-xs font-semibold transition-all duration-200"
                >
                    <span>{t.icon}</span>
                    <span>{t.label}</span>
                </button>
            ))}
        </div>
    )
}

// ============================
// SUB-CHAPTER ITEM
// ============================
const SubChapterItem = ({
    subChapter,
    chapterUuid,
    onDelete,
    onUpdate,
}: {
    subChapter: SubChapter
    chapterUuid?: string
    onDelete: () => void
    onUpdate: (updated: SubChapter) => void
}) => {
    const [isOpen, setIsOpen] = useState(subChapter.isOpen)
    const [saving, setSaving] = useState(false)

    // Create sub-chapter in backend once it has a title
    const handleTitleBlur = async (title: string) => {
        if (!chapterUuid || subChapter.uuid || !title.trim()) return
        try {
            setSaving(true)
            const created = await courseService.createSubChapter(chapterUuid, {
                title,
                order_number: subChapter.order,
            })
            onUpdate({ ...subChapter, title, uuid: created.uuid })
        } catch (e) {
            console.error("Failed to save sub-chapter", e)
        } finally {
            setSaving(false)
        }
    }

    const handleAddResource = (type: ResourceType) => {
        const newResource: Resource = {
            id: `r-${Date.now()}`,
            type,
            title: "",
            content: "",
            order: subChapter.resources.length + 1,
        }
        onUpdate({ ...subChapter, resources: [...subChapter.resources, newResource] })
    }

    const handleDeleteResource = async (resourceId: string) => {
        const resource = subChapter.resources.find((r) => r.id === resourceId)
        if (resource?.backendId) {
            try { await courseService.deleteResource(resource.backendId) } catch { /* ignore */ }
        }
        onUpdate({ ...subChapter, resources: subChapter.resources.filter((r) => r.id !== resourceId) })
    }

    const handleUpdateResource = (updated: Resource) => {
        onUpdate({ ...subChapter, resources: subChapter.resources.map((r) => r.id === updated.id ? updated : r) })
    }

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div
                className="flex items-center gap-3 px-4 py-3 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="text-gray-400 text-xs w-4">{isOpen ? "▼" : "►"}</span>
                <span className="text-gray-500 text-xs">—</span>
                <input
                    type="text"
                    defaultValue={subChapter.title}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => onUpdate({ ...subChapter, title: e.target.value })}
                    onBlur={(e) => handleTitleBlur(e.target.value)}
                    placeholder="Sub-chapter title..."
                    className="flex-1 bg-transparent text-sm font-medium text-gray-700 outline-none placeholder:text-gray-400 cursor-text"
                />
                {subChapter.uuid && <span className="text-xs text-green-500">✓</span>}
                {saving && <span className="text-xs text-accent animate-pulse">saving...</span>}
                <span className="text-xs text-gray-400">{subChapter.resources.length} res.</span>
                <button
                    onClick={(e) => { e.stopPropagation(); onDelete() }}
                    className="text-gray-300 hover:text-red-400 transition-colors text-xs px-1 ml-1"
                >
                    ✕
                </button>
            </div>

            {isOpen && (
                <div className="px-4 py-3 bg-white flex flex-col gap-2">
                    {subChapter.resources.length === 0 && (
                        <p className="text-xs text-gray-400 text-center py-2">No resources yet</p>
                    )}
                    {subChapter.resources.map((resource) => (
                        <ResourceItem
                            key={resource.id}
                            resource={resource}
                            subChapterUuid={subChapter.uuid}
                            onDelete={() => handleDeleteResource(resource.id)}
                            onUpdate={handleUpdateResource}
                        />
                    ))}
                    <AddResourceBar onAdd={handleAddResource} />
                </div>
            )}
        </div>
    )
}

// ============================
// CHAPTER ITEM
// ============================
const ChapterItem = ({
    chapter,
    index,
    courseUuid,
    onDelete,
    onUpdate,
}: {
    chapter: Chapter
    index: number
    courseUuid?: string | null
    onDelete: () => void
    onUpdate: (updated: Chapter) => void
}) => {
    const [isOpen, setIsOpen] = useState(chapter.isOpen)
    const [saving, setSaving] = useState(false)

    const totalResources = chapter.subChapters.reduce((acc, sc) => acc + sc.resources.length, 0)

    // Create chapter in backend on title blur
    const handleTitleBlur = async (title: string) => {
        if (!courseUuid || chapter.uuid || !title.trim()) return
        try {
            setSaving(true)
            const created = await courseService.createChapter(courseUuid, {
                title,
                order_number: chapter.order,
            })
            onUpdate({ ...chapter, title, uuid: created.uuid })
        } catch (e) {
            console.error("Failed to save chapter", e)
        } finally {
            setSaving(false)
        }
    }

    const handleAddSubChapter = () => {
        const newSub: SubChapter = {
            id: `sc-${Date.now()}`,
            title: "",
            order: chapter.subChapters.length + 1,
            resources: [],
            isOpen: false,
        }
        onUpdate({ ...chapter, subChapters: [...chapter.subChapters, newSub] })
    }

    const handleDeleteSubChapter = async (subId: string) => {
        const sub = chapter.subChapters.find((sc) => sc.id === subId)
        if (sub?.uuid) {
            try { await courseService.deleteSubChapter(sub.uuid) } catch { /* ignore */ }
        }
        onUpdate({ ...chapter, subChapters: chapter.subChapters.filter((sc) => sc.id !== subId) })
    }

    const handleUpdateSubChapter = (updated: SubChapter) => {
        onUpdate({ ...chapter, subChapters: chapter.subChapters.map((sc) => sc.id === updated.id ? updated : sc) })
    }

    return (
        <div className="border-2 border-gray-200 rounded-xl overflow-hidden">
            <div
                className="flex items-center gap-3 px-5 py-4 bg-white cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="text-gray-400 text-xs w-4">{isOpen ? "▼" : "►"}</span>
                <span className="text-xs font-bold text-gray-400 w-5">{index + 1}.</span>
                <input
                    type="text"
                    defaultValue={chapter.title}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => onUpdate({ ...chapter, title: e.target.value })}
                    onBlur={(e) => handleTitleBlur(e.target.value)}
                    placeholder="Chapter title..."
                    className="flex-1 bg-transparent font-semibold text-gray-800 outline-none placeholder:text-gray-400 cursor-text"
                />
                {chapter.uuid && <span className="text-xs text-green-500">✓ saved</span>}
                {saving && <span className="text-xs text-accent animate-pulse">saving...</span>}
                <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>{chapter.subChapters.length} sub-ch.</span>
                    <span>·</span>
                    <span>{totalResources} res.</span>
                </div>
                <button
                    onClick={(e) => { e.stopPropagation(); onDelete() }}
                    className="text-gray-300 hover:text-red-400 transition-colors text-xs px-1 ml-2"
                >
                    ✕
                </button>
            </div>

            {isOpen && (
                <div className="px-5 py-4 bg-gray-50 border-t border-gray-200 flex flex-col gap-3">
                    {!courseUuid && (
                        <p className="text-xs text-amber-500 text-center py-1">📝 Complete Step 1 first to enable saving chapters</p>
                    )}
                    {chapter.subChapters.length === 0 && (
                        <p className="text-xs text-gray-400 text-center py-2">No sub-chapters yet</p>
                    )}
                    {chapter.subChapters.map((sc) => (
                        <SubChapterItem
                            key={sc.id}
                            subChapter={sc}
                            chapterUuid={chapter.uuid}
                            onDelete={() => handleDeleteSubChapter(sc.id)}
                            onUpdate={handleUpdateSubChapter}
                        />
                    ))}
                    <button
                        onClick={handleAddSubChapter}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-dashed border-gray-300 hover:border-accent hover:text-accent hover:bg-accent/5 text-gray-400 text-sm font-semibold transition-all duration-200 w-full justify-center"
                    >
                        <span>+</span>
                        <span>Add Sub-chapter</span>
                    </button>
                </div>
            )}
        </div>
    )
}

// ============================
// OUTLINE SIDEBAR
// ============================
const OutlineSidebar = ({ chapters }: { chapters: Chapter[] }) => {
    return (
        <aside className="w-64 shrink-0 border-l border-gray-200 pl-6">
            <h2 className="text-lg font-bold text-accent uppercase tracking-widest mb-4">Course Outline</h2>

            {chapters.length === 0 && (
                <p className="text-xs text-gray-400">No content yet</p>
            )}

            <div className="flex flex-col gap-3">
                {chapters.map((chapter, ci) => (
                    <div key={chapter.id}>
                        <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-xs font-bold text-gray-400">{ci + 1}.</span>
                            <span className="text-sm font-semibold text-gray-700 truncate">
                                {chapter.title || "Untitled chapter"}
                            </span>
                        </div>

                        {chapter.subChapters.length > 0 && (
                            <div className="ml-4 flex flex-col gap-1 border-l-2 border-gray-100 pl-3">
                                {chapter.subChapters.map((sc, si) => (
                                    <div key={sc.id}>
                                        <div className="flex items-center gap-1.5 mb-0.5">
                                            <span className="text-xs text-gray-400">{ci + 1}.{si + 1}</span>
                                            <span className="text-xs text-gray-600 truncate">
                                                {sc.title || "Untitled"}
                                            </span>
                                        </div>

                                        {sc.resources.length > 0 && (
                                            <div className="ml-3 flex flex-col gap-0.5">
                                                {sc.resources.map((r) => (
                                                    <div key={r.id} className="flex items-center gap-1.5">
                                                        <span className={`text-xs w-1.5 h-1.5 rounded-full inline-block ${r.type === "video" ? "bg-blue-400" :
                                                                r.type === "text" ? "bg-green-400" :
                                                                    r.type === "image" ? "bg-purple-400" : "bg-orange-400"
                                                            }`} />
                                                        <span className="text-xs text-gray-400 truncate">
                                                            {r.title || <span className="italic">No title</span>}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {chapters.length > 0 && (
                <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col gap-1.5">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Legend</p>
                    {[
                        { color: "bg-blue-400", label: "Video" },
                        { color: "bg-green-400", label: "Text" },
                        { color: "bg-orange-400", label: "File" },
                        { color: "bg-purple-400", label: "Image" },
                    ].map((l) => (
                        <div key={l.label} className="flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${l.color}`} />
                            <span className="text-xs text-gray-400">{l.label}</span>
                        </div>
                    ))}
                </div>
            )}
        </aside>
    )
}

// ============================
// COURSE CONTENT (STEP 2)
// ============================
const CourseContent = () => {
    const { createdCourseUuid } = useNewCourse()
    const [chapters, setChapters] = useState<Chapter[]>([])

    const handleAddChapter = () => {
        const newChapter: Chapter = {
            id: `ch-${Date.now()}`,
            title: "",
            order: chapters.length + 1,
            subChapters: [],
            isOpen: true,
        }
        setChapters([...chapters, newChapter])
    }

    const handleDeleteChapter = async (chapterId: string) => {
        const chapter = chapters.find((c) => c.id === chapterId)
        if (chapter?.uuid) {
            try { await courseService.deleteChapter(chapter.uuid) } catch { /* ignore */ }
        }
        setChapters(chapters.filter((c) => c.id !== chapterId))
    }

    const handleUpdateChapter = (updated: Chapter) => {
        setChapters(chapters.map((c) => (c.id === updated.id ? updated : c)))
    }

    return (
        <section className="mt-6">
            <h1 className="text-2xl font-bold mb-6 text-center tracking-tight">Course Content</h1>

            <div className="flex gap-8">
                <div className="flex-1 flex flex-col gap-4">
                    {chapters.map((chapter, index) => (
                        <ChapterItem
                            key={chapter.id}
                            chapter={chapter}
                            index={index}
                            courseUuid={createdCourseUuid}
                            onDelete={() => handleDeleteChapter(chapter.id)}
                            onUpdate={handleUpdateChapter}
                        />
                    ))}

                    <button
                        onClick={handleAddChapter}
                        className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 hover:border-accent hover:text-accent hover:bg-accent/5 text-gray-400 font-semibold transition-all duration-200 w-full justify-center"
                    >
                        <span className="text-lg">+</span>
                        <span>Add Chapter</span>
                    </button>
                </div>

                <OutlineSidebar chapters={chapters} />
            </div>
        </section>
    )
}

export default CourseContent