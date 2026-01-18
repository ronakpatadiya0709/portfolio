import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Github, Globe, Calendar } from "lucide-react";
import connectDB from "@/lib/db";
import { Project } from "@/lib/models";
import { Badge } from "@/components/ui/badge";
import { notFound } from "next/navigation";
import { Separator } from "@/components/ui/separator";

export const dynamic = 'force-dynamic';

async function getProject(slug: string) {
    try {
        await connectDB();
        // Try finding by slug first, if not a valid slug, it might be an ID if we used IDs in links
        const project = await Project.findOne({ slug }).lean() || await Project.findById(slug).catch(() => null);

        if (!project) return null;

        return {
            ...project,
            _id: project._id.toString(),
            createdAt: project.createdAt?.toISOString(),
            updatedAt: project.updatedAt?.toISOString(),
        };
    } catch (error) {
        return null;
    }
}

export default async function ProjectDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project: any = await getProject(slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background py-20 px-4">
            <div className="container mx-auto max-w-4xl">
                <Link href="/projects">
                    <Button variant="ghost" className="gap-2 pl-0 mb-8 hover:pl-2 transition-all">
                        <ArrowLeft className="h-4 w-4" /> Back to Projects
                    </Button>
                </Link>

                <div className="space-y-8">
                    <div>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <h1 className="text-4xl md:text-5xl font-bold">{project.title}</h1>
                            <div className="flex gap-2">
                                {project.demoUrl && (
                                    <Link href={project.demoUrl} target="_blank">
                                        <Button size="sm" className="gap-2">
                                            <Globe className="h-4 w-4" /> Live Demo
                                        </Button>
                                    </Link>
                                )}
                                {project.repoUrl && (
                                    <Link href={project.repoUrl} target="_blank">
                                        <Button variant="outline" size="sm" className="gap-2">
                                            <Github className="h-4 w-4" /> Source Code
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-muted-foreground text-sm">
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> {new Date(project.createdAt).toLocaleDateString()}
                            </span>
                            {project.featured && <Badge>Featured</Badge>}
                        </div>
                    </div>

                    <Separator />

                    <div className="grid md:grid-cols-[2fr_1fr] gap-10">
                        <div className="space-y-6">
                            {project.images && project.images.length > 0 && (
                                <div className="space-y-4">
                                    {project.images.map((img: string, i: number) => (
                                        <div key={i} className="overflow-hidden rounded-xl border shadow-sm">
                                            <img
                                                src={img}
                                                alt={`${project.title} screenshot ${i + 1}`}
                                                className="w-full h-auto"
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}

                            <section>
                                <h2 className="text-xl font-semibold mb-3">About</h2>
                                <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap leading-relaxed text-muted-foreground">
                                    {project.content || project.description}
                                </div>
                            </section>
                        </div>

                        <div className="space-y-6">
                            <section className="bg-muted/30 p-6 rounded-xl border">
                                <h2 className="text-sm font-semibold mb-4 uppercase tracking-wider text-muted-foreground">Tech Stack</h2>
                                <div className="flex flex-wrap gap-2">
                                    {project.techStack.map((tech: string) => (
                                        <Badge key={tech} variant="secondary">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
