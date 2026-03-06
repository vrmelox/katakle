import { CourseTypes } from '../types/types';
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import Image from "next/image";
import StarIcon from '@mui/icons-material/Star';

export default function CourseFormat({ course }: { course: CourseTypes }) {
    return (
        <section className="bg-white text-gray-900 border border-gray-200 rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer">
            <img
                src={course.image}
                alt={course.title}
                className="w-full h-64 object-cover"
            />
            <div className="p-4">
                <div className="flex justify-between">
                    <div className="border border-[#4A53FA] text-[#4A53FA] rounded-sm px-2 py-1 hover:bg-[#4A53FA] hover:text-white transition-all duration-300 cursor-pointer">{course.category}</div>
                    <div className="flex items-center gap-1">
                        <AccessTimeFilledIcon />
                        <p>{course.duration}</p>
                    </div>
                </div>
                <h3 className="flex mt-4 text-xl font-semibold hover:text-[#4A53FA] transition-all duration-300 cursor-pointer justify-start">{course.title}</h3>
                <div className="flex justify-between mt-4 border-b-2 border-gray-200 pb-4">
                    <div className="flex items-center gap-2">
                        <Image src={course.instructorImage} alt={course.instructor} width={48} height={48} className="w-8 h-8 rounded-full object-cover" />
                        <p>{course.instructor}</p>
                    </div>
                    <div className="flex items-center gap-1 ">
                        <StarIcon className="text-yellow-500" />
                        <p className="font-semibold">{course.rating}</p>
                    </div>
                </div>
                <div className="flex justify-between mt-4">
                    <p className="text-3xl font-semibold">{course.price}</p>
                    <div className="flex items-center gap-1 text-sm font-semibold text-[#4A53FA] border border-[#4A53FA] rounded-full px-2 py-1 hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer">
                        <p className="">Enroll Now</p>
                        <img src="/arrow.svg" alt="arrow" className="w-3 h-3" />
                    </div>
                </div>
            </div>
        </section>
    );
}