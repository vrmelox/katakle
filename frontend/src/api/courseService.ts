import { api } from "./api";

// ============================
// TYPES
// ============================

export type CourseType = "premium" | "free" | "subscription";
export type CourseLevel = "beginner" | "intermediate" | "advanced";
export type ResourceType = "video" | "text" | "document" | "image";

export interface CourseCreateData {
    title: string;
    description: string;
    domain_id: number;
    cover_image?: string;
    cover_video?: string;
    type: CourseType;
    level: CourseLevel;
    price?: number;
    discount_price?: number;
    language: string;
    duration?: string;
    what_you_will_learn?: string[];
    prerequisites?: string[];
    audiences?: string[];
    materials?: string[];
}

export interface CourseUpdateData extends Partial<CourseCreateData> {
    published?: boolean;
}

export interface ChapterCreateData {
    title: string;
    description?: string;
    order_number: number;
}

export interface SubChapterCreateData {
    title: string;
    description?: string;
    order_number: number;
}

export interface ResourceCreateData {
    title: string;
    description?: string;
    url?: string;
    duration?: number;
    type: ResourceType;
    order_number: number;
    mandatory?: boolean;
}

// ============================
// API RESPONSES
// ============================

export interface CourseResponse {
    uuid: string;
    slug: string;
    title: string;
    description?: string;
    cover_image?: string;
    price?: number;
    level?: string;
    duration?: string;
    language?: string;
    published: boolean;
    domain?: { name: string };
    instructor?: { first_name: string; last_name: string; avatar: string };
    what_you_will_learn?: string[];
    audiences?: string[];
    prerequisites?: string[];
    materials?: string[];
    [key: string]: any;
}

export interface ChapterResponse {
    uuid: string;
    slug: string;
    title: string;
    order_number: number;
    [key: string]: unknown;
}

export interface SubChapterResponse {
    uuid: string;
    slug: string;
    title: string;
    order_number: number;
    [key: string]: unknown;
}

export interface ResourceResponse {
    id: number;
    title: string;
    type: ResourceType;
    url?: string;
    order_number: number;
    [key: string]: unknown;
}

export interface PaginatedCourseResponse {
    success: boolean;
    data: CourseResponse[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        total_pages: number;
    };
}

// ============================
// COURSE
// ============================

export const getCourses = async (page: number = 1, limit: number = 10, instructorId?: number, published?: boolean): Promise<PaginatedCourseResponse> => {
    const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
    });

    if (instructorId !== undefined) {
        params.append("instructor_id", instructorId.toString());
    }

    if (published !== undefined) {
        params.append("published", published.toString());
    }

    const res = await api.get(`/courses?${params.toString()}`);
    return res.data;
};

export const getCourseById = async (uuid: string): Promise<CourseResponse> => {
    const res = await api.get(`/courses/${uuid}`);
    return res.data.data;
};

export const createCourse = async (data: CourseCreateData): Promise<CourseResponse> => {
    const res = await api.post("/courses", data);
    return res.data.data;
};

export const updateCourse = async (uuid: string, data: CourseUpdateData): Promise<CourseResponse> => {
    const res = await api.put(`/courses/${uuid}`, data);
    return res.data.data;
};

export const deleteCourse = async (uuid: string): Promise<void> => {
    await api.delete(`/courses/${uuid}`);
};

// ============================
// CHAPTERS
// ============================

export const getChaptersByCourse = async (courseUuid: string): Promise<ChapterResponse[]> => {
    const res = await api.get(`/courses/${courseUuid}/chapters`);
    return res.data.data;
};

export const createChapter = async (courseUuid: string, data: ChapterCreateData): Promise<ChapterResponse> => {
    const res = await api.post(`/courses/${courseUuid}/chapters`, data);
    return res.data.data;
};

export const updateChapter = async (uuid: string, data: Partial<ChapterCreateData>): Promise<ChapterResponse> => {
    const res = await api.put(`/chapters/${uuid}`, data);
    return res.data.data;
};

export const deleteChapter = async (uuid: string): Promise<void> => {
    await api.delete(`/chapters/${uuid}`);
};

// ============================
// SUB-CHAPTERS
// ============================

export const createSubChapter = async (chapterUuid: string, data: SubChapterCreateData): Promise<SubChapterResponse> => {
    const res = await api.post(`/chapters/${chapterUuid}/sub-chapters`, data);
    return res.data.data;
};

export const deleteSubChapter = async (uuid: string): Promise<void> => {
    await api.delete(`/sub-chapters/${uuid}`);
};

// ============================
// RESOURCES
// ============================

export const createResource = async (subChapterUuid: string, data: ResourceCreateData): Promise<ResourceResponse> => {
    const res = await api.post(`/sub-chapters/${subChapterUuid}/resources`, data);
    return res.data.data;
};

export const deleteResource = async (id: number): Promise<void> => {
    await api.delete(`/resources/${id}`);
};
