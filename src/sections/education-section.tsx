import Section from "../components/section";
import { GraduationCap } from "lucide-react";

export default function EducationSection() {
    return (
        <Section title="Education">
            <div className="w-full border border-gray-200 p-6 rounded-xl hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start gap-3 md:items-center justify-between w-full text-gray-500">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-gray-200 rounded-lg p-3">
                            <GraduationCap className="size-6 text-indigo-600" />
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-gray-800">
                                Bachelor of Science in Computer Science
                            </h3>
                            <div className="text-gray-600">Panimalar Engineering College</div>
                            <div className="text-sm text-gray-400">Chennai, Tamil Nadu</div>
                        </div>
                    </div>
                    <div className="text-sm font-medium bg-gray-100 px-3 py-1 rounded-full">
                        Expected May 2027
                    </div>
                </div>
                <div className="mt-6 flex items-center gap-4">
                    <div className="text-sm">
                        <span className="text-gray-500">GPA: </span>
                        <span className="font-semibold text-indigo-600">8.2 / 10</span>
                    </div>
                </div>
            </div>
        </Section>
    );
}