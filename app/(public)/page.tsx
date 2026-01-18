import { HeroSection } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TechStack } from "@/components/sections/tech-stack";
import { ExperienceSection } from "@/components/sections/experience";
import { ContactFrom } from "@/components/sections/contact-form";

import { auth } from "@/auth";

export default async function Home() {
    const session = await auth();
    const adminEmail = process.env.ADMIN_EMAIL?.replace(/['"]+/g, '').trim().toLowerCase();
    const isAdmin = adminEmail && session?.user?.email === adminEmail;

    return (
        <main className="min-h-screen bg-background">
            <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="font-bold text-xl">Portfolio</div>
                    <div className="flex items-center gap-4">
                        <Link href="#projects" className="text-sm font-medium hover:text-primary">
                            Projects
                        </Link>
                        <Link href="#about" className="text-sm font-medium hover:text-primary">
                            About
                        </Link>
                        <Link href="/blog" className="text-sm font-medium hover:text-primary">
                            Blog
                        </Link>
                        <Link href="#contact" className="text-sm font-medium hover:text-primary">
                            Contact
                        </Link>
                        {isAdmin && (
                            <Link href="/admin" className="text-sm font-medium hover:text-primary">
                                Admin
                            </Link>
                        )}
                        <ModeToggle />
                    </div>
                </div>
            </nav>

            <section className="pt-16">
                <HeroSection />
            </section>

            <section id="projects" className="py-20 px-4">
                <div className="container mx-auto">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-600 dark:from-emerald-300 dark:to-green-500">
                            Featured Projects
                        </h2>
                        <Link href="/projects">
                            <Button variant="ghost" className="gap-2">
                                View All <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                    <FeaturedProjects />
                </div>
            </section>

            <section className="py-10">
                <TechStack />
            </section>

            <section id="about">
                <ExperienceSection />
            </section>

            <ContactFrom />

            <footer className="py-8 border-t">
                <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
                    © {new Date().getFullYear()} Portfolio. All rights reserved.
                </div>
            </footer>
        </main>
    );
}
