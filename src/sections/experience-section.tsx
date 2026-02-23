import Section from "../components/section";
import { Cpu, Globe } from "lucide-react";

export default function ExperienceSection() {
    const experience = [
        {
            icon: Cpu,
            title: "AI Intern",
            company: "Soven Developers",
            location: "Remote",
            start: "Jul 2025",
            end: "Oct 2025",
            description: [
                "Developed backend services for AI-driven workflows using Python and Flask.",
                "Implemented REST APIs and Flask-SocketIO event handlers for real-time features.",
                "Built multilingual communication logic with AI-assisted translation.",
                "Managed environment configuration, dependency handling, and backend stabilization.",
                "Improved system reliability by reducing runtime failures.",
            ],
            techStack: "Python, Flask, Flask-SocketIO, REST APIs",
        },
        {
            icon: Globe,
            title: "AI Research & Development Intern",
            company: "Infosys SpringBoard",
            location: "Remote",
            start: "Nov 2024",
            end: "Jan 2025",
            description: [
                "Developed real-time competitor strategy tracker using Python, Selenium, BeautifulSoup.",
                "Automated multi-site product data scraping with 98%+ extraction accuracy.",
                "Integrated Hugging Face Transformers for trend and pricing analysis.",
                "Built Streamlit dashboard for visualization and insights.",
                "Reduced manual competitor analysis significantly.",
            ],
            techStack: "Python, Selenium, BeautifulSoup, Hugging Face, Streamlit",
        },
    ];

    return (
        <Section title="Experience">
            <div className="space-y-6">
                {experience.map((exp) => (
                    <div key={exp.title} className="w-full border border-gray-200 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                        <div className="flex flex-col md:flex-row items-start gap-3 md:items-center justify-between w-full text-gray-500">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-gray-200 rounded-lg p-3">
                                    <exp.icon className="size-6 text-indigo-600" />
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-gray-800">
                                        {exp.title}
                                    </h3>
                                    <div className="text-gray-600">{exp.company}</div>
                                    <div className="text-sm text-gray-400">{exp.location}</div>
                                </div>
                            </div>
                            <div className="text-sm font-medium bg-gray-100 px-3 py-1 rounded-full">
                                {exp.start} - {exp.end}
                            </div>
                        </div>
                        <ul className="list-disc px-5 mt-4 text-gray-600 space-y-1.5 text-sm">
                            {exp.description.map((desc, i) => (
                                <li key={i}>{desc}</li>
                            ))}
                        </ul>
                        <div className="mt-4 pt-4 border-t border-gray-100">
                            <p className="text-xs text-gray-500 font-medium">
                                Tech Stack: <span className="text-indigo-600">{exp.techStack}</span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}