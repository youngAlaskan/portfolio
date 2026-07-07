import Link from "next/link";
import React from "react";

export async function NavBar(): Promise<React.JSX.Element> {
    return (
        <nav className="border-b px-6 py-3 flex justify-between items-center sticky bg-surface top-0 border-border">
            {/* Left side */}
            <div>
                <Link href="/" className="text-xl text-text-primary">
                    Daniel
                </Link>
            </div>

            {/* Right side */}
            <div className="flex gap-x-3 justify-between items-center">
                <Link href="/about" className="text-text-secondary">
                    about
                </Link>

                <Link href="/projects" className="text-text-secondary">
                    projects
                </Link>
            </div>
        </nav>
    );
}