export default function Footer() {
    return (
        <footer className="mt-32 w-full text-center py-6 text-gray-500 border-t border-gray-200">
            <p className="text-sm">
                © {new Date().getFullYear()} Sanjay Kumar N. All rights reserved.
            </p>
            <p className="text-xs mt-2 text-gray-400">
                Software Developer | Cybersecurity Enthusiast | AI Developer
            </p>
        </footer>
    );
}