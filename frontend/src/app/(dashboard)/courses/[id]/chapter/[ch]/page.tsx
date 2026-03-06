"use client"

import { useParams } from "next/navigation"
import ChapterViewer from "@/components/ChapterViewer"

const ChapterPage = () => {
    const params = useParams()
    return (
        <ChapterViewer courseId={params.id as string} />
    )
}

export default ChapterPage