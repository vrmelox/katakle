import { courses } from "@/data/courses";
import Image from "next/image";
import Link from "next/link";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import LanguageIcon from '@mui/icons-material/Language';

export default function InstructorsPage() {
    // Get unique instructors
    const uniqueInstructors = Array.from(new Set(courses.map(c => c.instructor)))
        .map(name => {
            const course = courses.find(c => c.instructor === name);
            // Count courses by this instructor
            const courseCount = courses.filter(c => c.instructor === name).length;
            // Get main category
            const category = course?.category || "Education";

            return {
                name: name,
                image: course?.instructorImage || "/filo.jpg",
                title: `${category} Expert`,
                courseCount: courseCount,
                students: courseCount * 1250 + 500 // Mock student count
            };
        });

    return (
        <div className="container mx-auto px-8 py-12 text-black">
            <div className="text-center space-y-6 mb-16">
                <h1 className="font-extrabold text-4xl md:text-5xl leading-tight">
                    Meet Our <span className="text-secondary bg-black px-2 rounded-lg">Expert Instructors</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Configured by industry leaders from top tech companies and universities around the globe.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {uniqueInstructors.map((instructor, index) => (
                    <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                        <div className="relative h-64 overflow-hidden bg-gray-100">
                            <Image
                                src={instructor.image}
                                alt={instructor.name}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                                <Link href="#" className="text-white hover:text-accent transition-colors"><LinkedInIcon /></Link>
                                <Link href="#" className="text-white hover:text-accent transition-colors"><TwitterIcon /></Link>
                                <Link href="#" className="text-white hover:text-accent transition-colors"><LanguageIcon /></Link>
                            </div>
                        </div>

                        <div className="p-6 text-center space-y-3">
                            <h3 className="text-xl font-bold text-gray-900">{instructor.name}</h3>
                            <p className="text-accent font-medium text-sm uppercase tracking-wide">{instructor.title}</p>

                            <div className="flex items-center justify-center gap-6 pt-4 border-t border-gray-100 mt-4 text-sm text-gray-500">
                                <div>
                                    <span className="block font-bold text-gray-900 text-lg">{instructor.courseCount}</span>
                                    Courses
                                </div>
                                <div>
                                    <span className="block font-bold text-gray-900 text-lg">{(instructor.students / 1000).toFixed(1)}k+</span>
                                    Students
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-20 bg-gray-50 rounded-3xl p-12 text-center space-y-8">
                <h2 className="text-3xl font-bold">Want to become an instructor?</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Join our community of experts and help shape the future of education.
                    Share your knowledge with millions of students worldwide.
                </p>
                <button className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/30">
                    Start Teaching Today
                </button>
            </div>
        </div>
    );
}
