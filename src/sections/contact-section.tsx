import Section from "../components/section";
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";

export default function ContactSection() {
    return (
        <Section title="Contact">
            <div className="w-full space-y-6">
                {/* Contact Info */}
                <div className="grid md:grid-cols-2 gap-4">
                    <a
                        href="mailto:nsanjaykumarofficial@gmail.com"
                        className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all group"
                    >
                        <div className="bg-indigo-50 p-3 rounded-lg group-hover:bg-indigo-100 transition-colors">
                            <Mail className="size-5 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="text-sm font-medium text-gray-800">nsanjaykumarofficial@gmail.com</p>
                        </div>
                    </a>
                    <a
                        href="tel:+918056193634"
                        className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all group"
                    >
                        <div className="bg-indigo-50 p-3 rounded-lg group-hover:bg-indigo-100 transition-colors">
                            <Phone className="size-5 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Phone</p>
                            <p className="text-sm font-medium text-gray-800">+91 8056193634</p>
                        </div>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/nsanjaykumar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all group"
                    >
                        <div className="bg-indigo-50 p-3 rounded-lg group-hover:bg-indigo-100 transition-colors">
                            <Linkedin className="size-5 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">LinkedIn</p>
                            <p className="text-sm font-medium text-gray-800">linkedin.com/in/nsanjaykumar</p>
                        </div>
                    </a>
                    <a
                        href="https://github.com/sanjaykumarn123"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all group"
                    >
                        <div className="bg-indigo-50 p-3 rounded-lg group-hover:bg-indigo-100 transition-colors">
                            <Github className="size-5 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">GitHub</p>
                            <p className="text-sm font-medium text-gray-800">github.com/sanjaykumarn123</p>
                        </div>
                    </a>
                </div>

                {/* Contact Form */}
                <div className="border border-gray-200 rounded-xl p-6 mt-6">
                    <h3 className="font-semibold text-gray-800 mb-4">Send a Message</h3>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm"
                            />
                        </div>
                        <input
                            type="text"
                            placeholder="Subject"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm"
                        />
                        <textarea
                            rows={4}
                            placeholder="Your Message"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm resize-none"
                        />
                        <button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                            <Send className="size-4" />
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </Section>
    );
}