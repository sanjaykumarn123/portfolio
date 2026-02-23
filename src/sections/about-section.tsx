import Section from "../components/section";

export default function AboutSection() {
    return (
        <Section title="About">
            <div className="text-sm/6.5 max-w-3xl">
                <p>
                    Computer Science student passionate about backend systems, AI applications, and cybersecurity.
                    With hands-on experience in real-world AI backend development and automation, I specialize in building
                    scalable and secure software solutions that solve practical problems.
                </p>
                <p className="mt-5">
                    Currently serving as AWS Cloud Club Lead at Panimalar Engineering College, where I coordinate technical
                    events and foster collaborative learning environments. Active in bug bounty programs and vulnerability
                    reporting, with a strong interest in secure system design and penetration testing.
                </p>
                <p className="mt-5">
                    Whether it&apos;s developing AI-powered applications or securing digital infrastructure, I aim to deliver
                    intelligent, reliable, and impactful solutions that make a difference.
                </p>
            </div>
        </Section>
    );
}