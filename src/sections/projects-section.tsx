import Section from "../components/section";
import { TrendingUp, CloudRain } from "lucide-react";

export default function ProjectsSection() {
    const projects = [
        {
            title: "AI Finance Management Platform",
            description: "Full-stack AI finance platform for expense tracking and account management with automated receipt parsing.",
            techStack: ["Next.js", "React", "Tailwind CSS", "Supabase", "Prisma", "Inngest", "Arcjet", "Gemini AI"],
            impact: "Reduced manual financial tracking effort by over 60%",
            icon: TrendingUp,
            gradient: "from-blue-500 to-indigo-600",
        },
        {
            title: "Rainfall Prediction using ML",
            description: "Machine Learning model to predict rainfall using historical weather data with Random Forest Classifier.",
            techStack: ["Python", "Pandas", "Scikit-Learn", "Matplotlib"],
            impact: "Achieved over 85% prediction accuracy",
            icon: CloudRain,
            gradient: "from-cyan-500 to-blue-600",
        },
    ];

    return (
        <Section title="Projects">
            <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project) => (
                    <div
                        key={project.title}
                        className="group hover:-translate-y-1 transition-all duration-300 border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-xl"
                    >
                        <div className={`h-32 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                            <project.icon className="size-16 text-white/90" />
                        </div>
                        <div className="p-6">
                            <div className="flex items-start justify-between">
                                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                                    {project.title}
                                </h3>
                            </div>
                            <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <p className="text-xs text-indigo-600 font-medium">
                                    Impact: {project.impact}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}