import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Github, Globe } from "lucide-react";
import connectDB from "@/lib/db";
import { Project } from "@/lib/models";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = 'force-dynamic';

async function getAllProjects() {
    try {
        await connectDB();
        const projects = await Project.find({}).sort({ order: 1, createdAt: -1 }).lean();
        return projects.map((p: any) => ({
            ...p,
            _id: p._id.toString(),
            createdAt: p.createdAt?.toISOString(),
        }));
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        return [];
    }
}

export default async function ProjectsPage() {
    const projects = await getAllProjects();

    return (
        <main className="min-h-screen bg-background py-20 px-4">
            <div className="container mx-auto">
                <div className="mb-12">
                    <Link href="/">
                        <Button variant="ghost" className="gap-2 pl-0 hover:pl-2 transition-all">
                            <ArrowLeft className="h-4 w-4" /> Back to Home
                        </Button>
                    </Link>
                    <h1 className="text-4xl font-bold mt-4">All Projects</h1>
                    <p className="text-muted-foreground mt-2">
                        A complete list of my side projects, experiments, and work.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project: any) => (
                        <Card key={project._id} className="flex flex-col h-full hover:shadow-lg transition-shadow">
                            <CardHeader>
                                {project.images && project.images[0] && (
                                    <div className="w-full h-48 mb-4 overflow-hidden rounded-md">
                                        <img
                                            src={project.images[0]}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                                        />
                                    </div>
                                )}
                                <CardTitle className="flex justify-between items-start gap-2">
                                    <span className="truncate">{project.title}</span>
                                    {project.featured && <Badge variant="secondary">Featured</Badge>}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-1">
                                    {project.techStack.map((tech: string) => (
                                        <Badge key={tech} variant="outline" className="text-xs">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                            <CardFooter className="flex gap-2 pt-4 border-t">
                                {project.demoUrl && (
                                    <Link href={project.demoUrl} target="_blank" className="flex-1">
                                        <Button variant="default" size="sm" className="w-full gap-2">
                                            <Globe className="h-3 w-3" /> Demo
                                        </Button>
                                    </Link>
                                )}
                                {project.repoUrl && (
                                    <Link href={project.repoUrl} target="_blank" className="flex-1">
                                        <Button variant="outline" size="sm" className="w-full gap-2">
                                            <Github className="h-3 w-3" /> Code
                                        </Button>
                                    </Link>
                                )}
                                <Link href={`/projects/${project.slug || project._id}`} className="flex-1">
                                    <Button variant="secondary" size="sm" className="w-full">
                                        Details
                                    </Button>
                                </Link>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {projects.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground border border-dashed rounded-xl">
                        No projects found.
                    </div>
                )}
            </div>
        </main>
    );
}
