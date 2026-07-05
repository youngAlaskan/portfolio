import Link from "next/link";
import React from "react";

export async function NavBar(): Promise<React.JSX.Element> {
    return (
        <nav className="border-b px-6 py-3 flex justify-between items-center sticky top-0">
            {/* Left side */}
            <div>
                <Link href="/">
                    Daniel
                </Link>
            </div>

            {/* Right side */}
            <div>
                <Link href="/projects" className="text-gray-500">
                    projects
                </Link>
            </div>
        </nav>
    );
}