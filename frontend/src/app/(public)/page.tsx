"use client";

import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Image from 'next/image';
import { students } from '../../data/students';
import { companies } from '../../data/companies';
import CourseFormat from '../../components/CourseFormat';
import { courses } from '../../data/courses';
import Link from 'next/link';
import StarIcon from '@mui/icons-material/Star';
import { AuthProvider, useAuth } from "@/contexts/AuthContext";


export default function Home() {
    const { user } = useAuth();
    const coursesToShow = courses.slice(0, 6);
    return (
        <div className="container mx-auto px-8 py-12 text-black">
            {/* Hero Section */}
            <section className="grid md:grid-cols-2 gap-12 items-center min-h-[600px]">
                {/* Left Column - Content */}
                <div className="space-y-8">
                    {/* Title & Description */}
                    <div className="space-y-6">
                        <h1 className="font-extrabold text-4xl md:text-6xl leading-tight">
                            <span className="text-accent">Unlock Your Potential</span>
                            <br />
                            <span className="text-black">with Expert Courses</span>
                        </h1>

                        <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                            Learn from industry experts across tech, business, design,
                            and creative fields at your own pace.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-6 py-3 cursor-pointer flex items-center justify-center gap-2 bg-secondary text-black rounded-lg border-2 border-secondary hover:bg-secondary/80 hover:border-primary transition-all font-semibold text-lg shadow-lg">
                            <Link href={user ? `/${user.role}` : "/login"}>
                                Get Started
                                <ArrowOutwardIcon className="text-xl" />
                            </Link>
                        </button>

                        <button className="px-6 py-3 cursor-pointer flex items-center justify-center gap-2 text-black rounded-lg border-2 border-black hover:bg-black hover:text-white transition-all font-semibold text-lg">
                            How it works
                            <PlayArrowIcon className="text-xl" />
                        </button>
                    </div>

                    {/* Social Proof */}
                    <div className="flex items-center gap-4 pt-4">
                        <div className="flex -space-x-3">
                            {students.map((student) => (
                                <Image
                                    key={student.id}
                                    src={student.image}
                                    alt={student.name}
                                    width={48}
                                    height={48}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-white"
                                />
                            ))}
                        </div>
                        <div className="text-sm">
                            <p className="font-bold text-black">50,000+ Students</p>
                            <p className="text-gray-600">Learning worldwide</p>
                        </div>
                    </div>
                </div>

                {/* Right Column - Image & Decorations */}
                <div className="relative">
                    {/* Decorative Asterisk - positioned behind image */}
                    <div className="absolute -top-12 -left-12 z-0 opacity-30">
                        <Image
                            src="/asteblue.svg"
                            alt=""
                            width={180}
                            height={180}
                            className="animate-spin-slow"
                        />
                    </div>

                    {/* Main Image with rounded corners */}
                    <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                        <Image
                            src="/learning.jpg"
                            alt="Students learning together"
                            width={600}
                            height={600}
                            className="object-cover w-full h-auto"
                            priority
                        />

                        {/* Floating Badge 1 - Top Right */}
                        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold">Live Sessions</span>
                        </div>

                        {/* Floating Badge 2 - Bottom Left */}
                        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                            <span className="text-sm font-semibold">📚 Learn Anytime</span>
                        </div>
                    </div>

                    {/* Stats Card - Bottom Right */}
                    <div className="absolute -bottom-8 -right-8 bg-secondary p-6 rounded-2xl shadow-xl z-20">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-black">15K+</p>
                            <p className="text-sm text-gray-700">Active Learners</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Where our Alumni work - SECTION SÉPARÉE */}
            <section className="mt-20 pt-16 border-t-2 border-black border-b-2 pb-16">
                <div className="text-center space-y-6">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-black">
                        Where our Alumni work
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Our graduates are making an impact at leading companies worldwide
                    </p>

                    {/* Company Logos */}
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 pt-8">
                        {companies.map((company) => (
                            <div
                                key={company.id}
                                className="grayscale cursor-pointer hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
                            >
                                <Image
                                    src={company.image}
                                    alt={company.name}
                                    width={120}
                                    height={60}
                                    className="h-18 w-auto"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/*Our populars courses */}
            <section className="bg-[#BDBEE7] pt-20">
                <div className="text-center space-y-6">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-black">
                        Our populars courses
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        All of our couses offer assignments, mentorship, relevant resources and tools<br />
                        so you can learn in-depth everywhere your are and get the most out of your learning experience
                    </p>
                    <section className="pb-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                            {
                                coursesToShow.map((course) => (
                                    <CourseFormat key={course.id} course={course} />
                                ))
                            }
                        </div>

                        <button className="bg-accent  text-white mt-8 cursor-pointer px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors">
                            <Link href="/courses">
                                View All Courses
                            </Link>
                        </button>
                    </section>
                </div>
            </section>
            {/* Why Choose Us Section */}
            <section className="py-20">
                <div className="text-center space-y-6 mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-black">
                        Why Choose Our Platform?
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        We provide everything you need to succeed in your learning journey
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center space-y-4">
                        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                            <Image src="/diploma.svg" alt="teacher" width={48} height={48} className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold">Expert Instructors</h3>
                        <p className="text-gray-600">Learn from industry professionals with years of experience</p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center space-y-4">
                        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                            <Image src="/clock.svg" alt="clock" width={48} height={48} className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold">Flexible Learning</h3>
                        <p className="text-gray-600">Study at your own pace, anytime and anywhere</p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center space-y-4">
                        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                            <Image src="/certificate.svg" alt="certificate" width={48} height={48} className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold">Certifications</h3>
                        <p className="text-gray-600">Earn recognized certificates upon course completion</p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center space-y-4">
                        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                            <Image src="/icons/support.svg" alt="community" width={48} height={48} className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold">Community Support</h3>
                        <p className="text-gray-600">Connect with peers and mentors in our active community</p>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="bg-gradient-to-br px-4 from-accent/5 to-secondary/20 py-20 rounded-3xl">
                <div className="text-center space-y-6 mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-black">
                        What Our Students Say
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Hear from thousands of satisfied learners who transformed their careers
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow-lg space-y-4">
                        <div className="flex items-center gap-1 text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} />
                            ))}
                        </div>
                        <p className="text-gray-700 italic">
                            "This platform completely changed my career trajectory. The courses are practical and the instructors are amazing!"
                        </p>
                        <div className="flex items-center gap-3 pt-4 border-t">
                            <div className="w-12 h-12 bg-gray-300 rounded-full">
                                <img src="/filo.jpg" alt="" className="w-full h-full object-cover rounded-full" />
                            </div>
                            <div>
                                <p className="font-semibold">Sarah Johnson</p>
                                <p className="text-sm text-gray-600">Software Engineer</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg space-y-4">
                        <div className="flex items-center gap-1 text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} />
                            ))}
                        </div>
                        <p className="text-gray-700 italic">
                            "I went from zero to landing my dream job in just 6 months. The mentorship program is invaluable!"
                        </p>
                        <div className="flex items-center gap-3 pt-4 border-t">
                            <div className="w-12 h-12 bg-gray-300 rounded-full">
                                <img src="/femo.jpg" alt="" className="w-full h-full object-cover rounded-full" />
                            </div>
                            <div>
                                <p className="font-semibold">Michael Chen</p>
                                <p className="text-sm text-gray-600">UX Designer</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg space-y-4">
                        <div className="flex items-center gap-1 text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} />
                            ))}
                        </div>
                        <p className="text-gray-700 italic">
                            "Best investment in myself. The quality of content and support exceeded all my expectations!"
                        </p>
                        <div className="flex items-center gap-3 pt-4 border-t">
                            <div className="w-12 h-12 bg-gray-300 rounded-full">
                                <img src="/pino.jpg" alt="" className="w-full h-full object-cover rounded-full" />
                            </div>
                            <div>
                                <p className="font-semibold">Emily Rodriguez</p>
                                <p className="text-sm text-gray-600">Product Manager</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-10">
                <div className="bg-gradient-to-r from-accent to-primary rounded-3xl p-12 text-center text-white space-y-6">
                    <h2 className="text-3xl md:text-5xl font-extrabold">
                        Ready to Start Your Learning Journey?
                    </h2>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
                        Join thousands of students already learning and growing their skills
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <button className="cursor-pointer px-8 py-4 bg-white text-accent rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg">
                            Browse Courses
                        </button>
                        <button className="cursor-pointer px-8 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-accent transition-all">
                            Contact Us
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}