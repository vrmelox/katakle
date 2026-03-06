"use client"

import { useState } from "react"
import { useNewCourse } from "@/contexts/NewCourseContext"

// ============================
// IMAGE UPLOAD
// ============================
const ImageUpload = ({ value, onChange }: { value: string; onChange: (url: string) => void }) => {
    const [preview, setPreview] = useState<string | null>(value || null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onloadend = () => {
            const result = reader.result as string
            setPreview(result)
            onChange(result)
        }
        reader.readAsDataURL(file)
    }

    return (
        <div className="flex-shrink-0 w-64">
            <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Intro Image
            </label>
            <label className="group relative border-2 border-dashed border-gray-300 hover:border-accent rounded-xl bg-white h-60 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-accent/5 overflow-hidden">
                {preview ? (
                    <>
                        <img src={preview} alt="preview" className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                            <span className="text-white text-sm font-semibold">Change image</span>
                        </div>
                    </>
                ) : (
                    <>
                        <img src="/upload-image.png" alt="upload" className="w-12 h-12 mb-3 opacity-40 group-hover:opacity-70 transition-opacity" />
                        <span className="text-sm font-semibold text-gray-500 group-hover:text-accent transition-colors">Click to upload</span>
                        <span className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</span>
                    </>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
            </label>
            {preview && (
                <button
                    onClick={() => { setPreview(null); onChange("") }}
                    className="mt-2 text-xs text-red-400 hover:text-red-600 transition-colors w-full text-center"
                >
                    ✕ Remove image
                </button>
            )}
        </div>
    )
}

// ============================
// VIDEO UPLOAD
// ============================
const VideoUpload = ({ value, onChange }: { value: string; onChange: (url: string) => void }) => {
    const [preview, setPreview] = useState<string | null>(value || null)
    const [uploading, setUploading] = useState(false)

    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setUploading(true)
        const url = URL.createObjectURL(file)
        await new Promise(resolve => setTimeout(resolve, 800))
        setPreview(url)
        onChange(url)
        setUploading(false)
    }

    return (
        <div className="flex-shrink-0 w-64">
            <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Intro Video
            </label>
            <label className="group relative border-2 border-dashed border-gray-300 hover:border-accent rounded-xl bg-white h-60 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-accent/5 overflow-hidden">
                {uploading && (
                    <div className="flex flex-col items-center gap-2">
                        <div className="animate-spin w-6 h-6 border-2 border-accent border-t-transparent rounded-full" />
                        <span className="text-sm font-semibold text-accent">Uploading...</span>
                    </div>
                )}

                {!uploading && preview && (
                    <>
                        <video src={preview} className="absolute inset-0 w-full h-full object-cover" muted />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                            <span className="text-white text-2xl">▶</span>
                            <span className="text-white text-sm font-semibold">Change video</span>
                        </div>
                        <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">
                            ✓ Uploaded
                        </div>
                    </>
                )}

                {!uploading && !preview && (
                    <>
                        <img src="/upload-video.png" alt="upload" className="w-12 h-12 mb-3 opacity-40 group-hover:opacity-70 transition-opacity" />
                        <span className="text-sm font-semibold text-gray-500 group-hover:text-accent transition-colors">Click to upload</span>
                        <span className="text-xs text-gray-400 mt-1">MP4, MOV up to 500MB</span>
                    </>
                )}

                <input type="file" accept="video/*" className="hidden" onChange={handleChange} />
            </label>
            {preview && (
                <button
                    onClick={() => { setPreview(null); onChange("") }}
                    className="mt-2 text-xs text-red-400 hover:text-red-600 transition-colors w-full text-center"
                >
                    ✕ Remove video
                </button>
            )}
        </div>
    )
}

// ============================
// COURSE DETAILS (STEP 1)
// ============================
const CourseDetails = () => {
    const { courseData, setCourseData } = useNewCourse()

    const set = (patch: Partial<typeof courseData>) =>
        setCourseData({ ...courseData, ...patch })

    return (
        <section className="mt-6">
            <h1 className="text-2xl font-bold mb-6 text-center tracking-tight">Course Details</h1>

            {/* Row 1 : Image + Title/Description */}
            <div className="flex gap-6 mb-6">
                <ImageUpload
                    value={courseData.cover_image || ""}
                    onChange={(url) => set({ cover_image: url })}
                />

                <div className="flex-1 flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="title" className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Title</label>
                        <input
                            type="text"
                            id="title"
                            value={courseData.title}
                            placeholder="e.g. Complete Web Development Bootcamp"
                            className="border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 bg-white outline-none transition-colors placeholder:text-gray-400 text-sm"
                            onChange={(e) => set({ title: e.target.value })}
                        />
                    </div>
                    <div className="flex gap-6">
                        <div className="flex flex-col gap-1.5 w-full">
                            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">What Will Be Learned</label>
                            <input
                                type="text"
                                placeholder="Each argument separated by a comma"
                                defaultValue={courseData.what_you_will_learn?.join(", ")}
                                className="border-2 w-full border-gray-200 focus:border-accent rounded-xl px-4 py-3 bg-white outline-none transition-colors placeholder:text-gray-400 text-sm"
                                onChange={(e) => set({ what_you_will_learn: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5 w-full">
                            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Materials</label>
                            <input
                                type="text"
                                placeholder="Each material (PC, Software, etc) separated by a comma"
                                defaultValue={courseData.materials?.join(", ")}
                                className="border-2 w-full border-gray-200 focus:border-accent rounded-xl px-4 py-3 bg-white outline-none transition-colors placeholder:text-gray-400 text-sm"
                                onChange={(e) => set({ materials: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
                            />
                        </div>
                    </div>
                    <div className="flex gap-6 w-full">
                        <div className="flex flex-col gap-1.5 w-full">
                            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Prerequisites</label>
                            <input
                                type="text"
                                placeholder="Each prerequisite separated by a comma"
                                defaultValue={courseData.prerequisites?.join(", ")}
                                className="border-2 w-full border-gray-200 focus:border-accent rounded-xl px-4 py-3 bg-white outline-none transition-colors placeholder:text-gray-400 text-sm"
                                onChange={(e) => set({ prerequisites: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5 w-full">
                            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Audiences</label>
                            <input
                                type="text"
                                placeholder="Each audience separated by a comma"
                                defaultValue={courseData.audiences?.join(", ")}
                                className="border-2 w-full border-gray-200 focus:border-accent rounded-xl px-4 py-3 bg-white outline-none transition-colors placeholder:text-gray-400 text-sm"
                                onChange={(e) => set({ audiences: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-1.5 flex-1">
                        <label htmlFor="description" className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Description</label>
                        <textarea
                            id="description"
                            value={courseData.description}
                            placeholder="Describe what the course is about..."
                            className="border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 bg-white outline-none transition-colors placeholder:text-gray-400 text-sm resize-none h-44"
                            onChange={(e) => set({ description: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            {/* Row 2 : Video + Options + Level/Price */}
            <div className="flex gap-6">
                <VideoUpload
                    value={courseData.cover_video || ""}
                    onChange={(url) => set({ cover_video: url })}
                />

                <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-5">
                    <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Options</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {/* Language */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Language</label>
                            <select
                                value={courseData.language}
                                className="border-2 border-gray-200 focus:border-accent rounded-xl px-3 py-2.5 bg-white outline-none transition-colors text-sm cursor-pointer"
                                onChange={(e) => set({ language: e.target.value })}
                            >
                                <option value="">Select Language</option>
                                {["English", "French", "Spanish", "Arabic"].map((l) => (
                                    <option key={l} value={l.toLowerCase()}>{l}</option>
                                ))}
                            </select>
                        </div>

                        {/* Domain ID */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Domain</label>
                            <select
                                value={courseData.domain_id || ""}
                                className="border-2 border-gray-200 focus:border-accent rounded-xl px-3 py-2.5 bg-white outline-none transition-colors text-sm cursor-pointer"
                                onChange={(e) => set({ domain_id: Number(e.target.value) })}
                            >
                                <option value="">Select Domain</option>
                                <option value="1">Design</option>
                                <option value="2">Development</option>
                                <option value="3">Marketing</option>
                                <option value="4">Data Science</option>
                                <option value="5">Business</option>
                            </select>
                        </div>

                        {/* Duration */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Duration</label>
                            <input
                                type="text"
                                placeholder="3h 42m"
                                value={courseData.duration || ""}
                                className="border-2 border-gray-200 focus:border-accent rounded-xl px-3 py-2.5 bg-white outline-none transition-colors text-sm"
                                onChange={(e) => set({ duration: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-5">
                    <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Level & Pricing</h2>

                    {/* Level */}
                    <div className="flex flex-col gap-1.5 mb-4">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Level</label>
                        <select
                            value={courseData.level}
                            className="border-2 border-gray-200 focus:border-accent rounded-xl px-3 py-2.5 bg-white outline-none transition-colors text-sm cursor-pointer"
                            onChange={(e) => set({ level: e.target.value as typeof courseData.level })}
                        >
                            <option value="">Select level</option>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </div>

                    {/* Type (subscription / buy) */}
                    <div className="flex gap-4 mb-4">
                        {[
                            { label: "Subscription", value: "subscription" },
                            { label: "Buy", value: "premium" },
                            { label: "Free", value: "free" },
                        ].map((mode) => (
                            <label key={mode.value} className="flex items-center gap-2 cursor-pointer group">
                                <div className="relative">
                                    <input
                                        type="radio"
                                        name="course-type"
                                        value={mode.value}
                                        checked={courseData.type === mode.value}
                                        className="sr-only peer"
                                        onChange={(e) => set({ type: e.target.value as typeof courseData.type })}
                                    />
                                    <div className="w-4 h-4 rounded-full border-2 border-gray-300 peer-checked:border-accent bg-white transition-colors"></div>
                                    <div className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-accent scale-0 peer-checked:scale-100 transition-transform"></div>
                                </div>
                                <span className="text-sm text-gray-600 group-hover:text-gray-900 font-medium">{mode.label}</span>
                            </label>
                        ))}
                    </div>

                    {/* Pricing */}
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { id: "price", label: "Price", key: "price" as const },
                            { id: "discount-price", label: "Sale Price", key: "discount_price" as const },
                        ].map((item) => (
                            <div key={item.id} className="flex flex-col gap-1.5">
                                <label htmlFor={item.id} className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{item.label}</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-semibold">$</span>
                                    <input
                                        type="number"
                                        id={item.id}
                                        placeholder="0.00"
                                        value={courseData[item.key] ?? ""}
                                        onChange={(e) => set({ [item.key]: Number(e.target.value) })}
                                        className="border-2 border-gray-200 focus:border-accent rounded-xl pl-7 pr-3 py-2.5 bg-white outline-none transition-colors text-sm w-full"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CourseDetails