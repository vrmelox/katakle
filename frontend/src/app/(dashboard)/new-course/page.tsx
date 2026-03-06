"use client"
import { useEffect, useState } from "react"
import CourseDetails from "@/components/CourseDetails"
import CourseContent from "@/components/CourseContent"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { NewCourseProvider, useNewCourse } from "@/contexts/NewCourseContext"
import { createCourse, updateCourse } from "@/api/courseService"

// ============================
// STEP INDICATOR
// ============================
const steps = [
    { id: 1, label: "Course Details" },
    { id: 2, label: "Course Content" },
    { id: 3, label: "Course Preview" },
    { id: 4, label: "Publish" },
]

// ============================
// INNER PAGE (needs context)
// ============================
const NewCourseInner = () => {
    const { user } = useAuth()
    const router = useRouter()
    const { courseData, createdCourseUuid, setCreatedCourseUuid } = useNewCourse()

    const [step, setStep] = useState<number>(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (user && user.role !== "instructor") {
            router.push("/")
        }
    }, [user])

    const renderStep = () => {
        switch (step) {
            case 1: return <CourseDetails />
            case 2: return <CourseContent />
            case 3: return (
                <div className="mt-10 text-center text-gray-500">
                    <p className="text-lg font-semibold">Preview coming soon…</p>
                    <p className="text-sm mt-2">Your course has been saved. Review the content before publishing.</p>
                </div>
            )
            case 4: return (
                <div className="mt-10 text-center">
                    <p className="text-2xl font-bold mb-2">Ready to publish? 🚀</p>
                    <p className="text-gray-500 text-sm">Click "Publish" to make your course live for learners.</p>
                    {createdCourseUuid && (
                        <p className="mt-4 text-xs text-gray-400">Course UUID: {createdCourseUuid}</p>
                    )}
                </div>
            )
            default: return null
        }
    }

    // Step 1 → 2: create the course in the backend
    const handleNextStep = async () => {
        setError(null)

        if (step === 1) {
            // Validate required fields
            if (!courseData.title || !courseData.description || !courseData.language || !courseData.level || !courseData.type || !courseData.domain_id) {
                setError("Please fill in all required fields: title, description, language, level, type and domain.")
                return
            }

            if (!createdCourseUuid) {
                // First time — create the course
                try {
                    setLoading(true)
                    const created = await createCourse(courseData)
                    setCreatedCourseUuid(created.uuid)
                } catch (e: unknown) {
                    const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed to create course. Check all fields."
                    setError(msg)
                    return
                } finally {
                    setLoading(false)
                }
            }
            // If course was already created (navigating back and forward), just proceed
        }

        if (step === 4) {
            // Publish
            if (createdCourseUuid) {
                try {
                    setLoading(true)
                    const published = true
                    await updateCourse(createdCourseUuid, { published })
                    router.push("/instructor")
                } catch {
                    setError("Failed to publish course.")
                } finally {
                    setLoading(false)
                }
            } else {
                router.push("/instructor")
            }
            return
        }

        setStep(step + 1)
    }

    const handlePreviousStep = () => {
        if (step === 1) {
            router.push("/instructor")
            return
        }
        setStep(step - 1)
    }

    return (
        <section className="px-8 py-6 min-h-screen text-black">
            {/* Step indicator */}
            <section className="relative bg-white p-4 rounded-sm">
                <div className="absolute top-8 left-4 right-4 border-b-2 border-black/20 z-0"></div>
                <div className="relative flex items-center justify-between z-10">
                    {steps.map((s) => (
                        <div key={s.id} className="flex items-center gap-1 flex-col">
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center ${step === s.id ? "bg-accent text-white" : step > s.id ? "bg-green-500 text-white" : "bg-black text-secondary"}`}>
                                {step > s.id ? "✓" : s.id}
                            </span>
                            <span className={`text-xs font-medium ${step === s.id ? "text-accent" : "text-gray-500"}`}>{s.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Error banner */}
            {error && (
                <div className="mt-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium">
                    ⚠ {error}
                </div>
            )}

            {/* Active step */}
            {renderStep()}

            {/* Navigation */}
            <section className="flex items-center justify-end mt-8 gap-3">
                <button
                    onClick={handlePreviousStep}
                    disabled={loading}
                    className="px-6 py-2.5 rounded-xl border-2 border-gray-300 text-gray-600 font-semibold text-sm hover:border-gray-400 hover:text-gray-900 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    {step === 1 ? "← Cancel" : "← Back"}
                </button>
                <button
                    onClick={handleNextStep}
                    disabled={loading}
                    className="px-6 cursor-pointer py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:opacity-90 transition-all duration-200 shadow-md shadow-accent/20 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {loading && <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />}
                    {step === 4 ? "🚀 Publish" : "Next Step →"}
                </button>
            </section>
        </section>
    )
}

// ============================
// PAGE EXPORT (wraps with Provider)
// ============================
const NewCourse = () => (
    <NewCourseProvider>
        <NewCourseInner />
    </NewCourseProvider>
)

export default NewCourse
