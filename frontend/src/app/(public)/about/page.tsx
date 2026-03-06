import Image from 'next/image';

export default function AboutPage() {
    return (
        <div className="container mx-auto px-8 py-12 text-black">
            {/* Mission Section */}
            <div className="flex flex-col md:flex-row items-center gap-12 text-center md:text-left mb-20 bg-gray-50 rounded-3xl p-12">
                <div className="flex-1 space-y-6">
                    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                        Our Mission is to <br />
                        <span className="text-secondary bg-black px-2 rounded-lg">Democratize Education</span>
                    </h1>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        We believe that quality education should be accessible to everyone, everywhere.
                        By connecting expert instructors with eager learners, we're building a global community
                        where knowledge has no borders.
                    </p>
                </div>
                <div className="flex-1">
                    <Image
                        src="/learning.jpg"
                        alt="About Us"
                        width={600}
                        height={400}
                        className="rounded-2xl shadow-2xl object-cover w-full h-[300px]"
                    />
                </div>
            </div>

            {/* Our Story */}
            <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
                <div className="relative h-[400px] w-full bg-accent/10 rounded-3xl overflow-hidden">
                    <Image
                        src="/team-management.jpg"
                        alt="Our Story"
                        fill
                        className="object-cover opacity-80"
                    />
                    {/* Fallback pattern if image fails or just as decoration */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-transparent"></div>
                    <div className="absolute bottom-8 left-8 text-white">
                        <p className="text-4xl font-bold">2024</p>
                        <p className="">Founded in Cotonou, Bénin</p>
                    </div>
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
                    <p className="text-gray-600">
                        It started with a simple idea: what if the best teachers in the world could reach students in any corner of the globe?
                    </p>
                    <p className="text-gray-600">
                        Founded by a group of educators and technologists, Educhive has grown from a small experiment
                        to a leading platform serving millions of learners. We are committed to providing high-quality content,
                        interactive learning experiences, and fostering a supportive community.
                    </p>
                    <div className="grid grid-cols-2 gap-8 pt-6 border-t">
                        <div>
                            <h3 className="font-bold text-4xl text-accent">50M+</h3>
                            <p className="text-gray-500 text-sm">Lessons Delivered</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-4xl text-accent">100+</h3>
                            <p className="text-gray-500 text-sm">Countries Reached</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team/Values Section */}
            <div className="bg-black text-white rounded-3xl p-16 text-center space-y-12">
                <div className="max-w-3xl mx-auto space-y-6">
                    <h2 className="text-3xl md:text-4xl font-extrabold">Driven by Values</h2>
                    <p className="text-gray-300">
                        We are a diverse team united by our passion for learning and teaching.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 text-left">
                    <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all">
                        <h3 className="text-xl font-bold text-secondary mb-3">Accessibility</h3>
                        <p className="text-gray-300">Making learning available to everyone, regardless of their background or location.</p>
                    </div>
                    <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all">
                        <h3 className="text-xl font-bold text-secondary mb-3">Quality</h3>
                        <p className="text-gray-300">Curating the best content from top-tier instructors and institutions.</p>
                    </div>
                    <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all">
                        <h3 className="text-xl font-bold text-secondary mb-3">Community</h3>
                        <p className="text-gray-300">Building a network where learners support each other's growth.</p>
                    </div>
                </div>

                <button className="bg-accent text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-accent/80 transition-all mt-8">
                    Join Our Team
                </button>
            </div>
        </div>
    );
}
