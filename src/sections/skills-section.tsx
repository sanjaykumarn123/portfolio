import Section from "../components/section";
import { Code, Layers, Wrench, Shield } from "lucide-react";

export default function SkillsSection() {
    const skillCategories = [
        {
            icon: Code,
            title: "Languages",
            skills: ["Java", "Python", "SQL", "JavaScript"],
        },
        {
            icon: Layers,
            title: "Technologies & Frameworks",
            skills: ["React.js", "Node.js", "NumPy", "Pandas", "Matplotlib", "PostgreSQL", "AWS"],
        },
        {
            icon: Wrench,
            title: "Tools",
            skills: ["Burp Suite", "Git", "GitHub", "Supabase", "Linux", "Nmap", "Subfinder", "Waybackurl", "ffuf"],
        },
        {
            icon: Shield,
            title: "Cybersecurity",
            skills: ["Penetration Testing", "Bug Bounty", "Vulnerability Assessment"],
        },
    ];

    return (
        <Section title="Skills">
            <div className="grid md:grid-cols-2 gap-6 w-full">
                {skillCategories.map((category) => (
                    <div key={category.title} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-indigo-50 p-2 rounded-lg">
                                <category.icon className="size-5 text-indigo-600" />
                            </div>
                            <h3 className="font-semibold text-gray-800">{category.title}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {category.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="text-xs bg-gray-100 hover:bg-indigo-50 hover:text-indigo-700 text-gray-600 px-3 py-1.5 rounded-full transition-colors"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}