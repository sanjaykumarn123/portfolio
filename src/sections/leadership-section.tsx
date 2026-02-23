import Section from "../components/section";
import { Award, Bug } from "lucide-react";

export default function LeadershipSection() {
    const activities = [
        {
            icon: Award,
            title: "AWS Cloud Club Lead",
            organization: "Panimalar Engineering College",
            description: "Coordinated technical events and managed student teams. Fostered collaborative learning environment.",
        },
        {
            icon: Bug,
            title: "Bug Bounty Hunter",
            organization: "Responsible Disclosure Programs",
            description: "Participated in responsible disclosure programs. Reported security vulnerabilities to companies.",
        },
    ];

    return (
        <Section title="Leadership & Activities">
            <div className="space-y-4 w-full">
                {activities.map((activity) => (
                    <div
                        key={activity.title}
                        className="flex items-start gap-4 p-5 border border-gray-200 rounded-xl hover:shadow-md transition-all"
                    >
                        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-3 rounded-lg shrink-0">
                            <activity.icon className="size-5 text-indigo-600" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold text-gray-800">{activity.title}</h3>
                            <p className="text-sm text-indigo-600 font-medium mt-0.5">{activity.organization}</p>
                            <p className="text-sm text-gray-600 mt-2 leading-relaxed">{activity.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
