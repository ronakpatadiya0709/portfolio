"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { ProjectForm } from "@/components/admin/project-form"
import { Badge } from "@/components/ui/badge"

interface Project {
    _id: string;
    title: string;
    slug: string;
    description: string;
    featured: boolean;
    techStack: string[];
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState(true)
    const [isSheetOpen, setIsSheetOpen] = useState(false)
    const [editingProject, setEditingProject] = useState<Project | null>(null)

    const fetchProjects = async () => {
        try {
            const res = await fetch("/api/projects")
            const data = await res.json()
            setProjects(data)
        } catch (error) {
            console.error("Failed to fetch projects", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProjects()
    }, [])

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this project?")) return

        try {
            const res = await fetch(`/api/projects/${id}`, { method: "DELETE" })
            if (res.ok) {
                setProjects(projects.filter((p) => p._id !== id))
            } else {
                const err = await res.json();
                alert(`Failed to delete: ${err.error}`);
            }
        } catch (error) {
            console.error("Failed to delete project", error)
            alert("Failed to delete project. Check console.");
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
                    <p className="text-muted-foreground">
                        Manage your portfolio projects.
                    </p>
                </div>
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        <Button onClick={() => setEditingProject(null)}>
                            <Plus className="mr-2 h-4 w-4" /> Add Project
                        </Button>
                    </SheetTrigger>
                    <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
                        <SheetHeader>
                            <SheetTitle>{editingProject ? "Edit Project" : "New Project"}</SheetTitle>
                            <SheetDescription>
                                {editingProject ? "Update existing project details." : "Add a new project to your portfolio."}
                            </SheetDescription>
                        </SheetHeader>
                        <div className="mt-6">
                            <ProjectForm
                                initialData={editingProject ? { ...editingProject, images: "", techStack: editingProject.techStack.join(", ") } as any : undefined}
                                onSuccess={() => {
                                    setIsSheetOpen(false)
                                    fetchProjects()
                                }}
                            />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Projects</CardTitle>
                    <CardDescription>
                        A list of your projects containing {projects.length} items.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead className="hidden md:table-cell">Slug</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {projects.map((project) => (
                                    <TableRow key={project._id}>
                                        <TableCell className="font-medium">
                                            {project.title}
                                            {project.featured && <Badge variant="secondary" className="ml-2 text-xs">Featured</Badge>}
                                        </TableCell>
                                        <TableCell className="hidden md:table-cell">{project.slug}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline">Published</Badge>
                                        </TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => {
                                                    setEditingProject(project)
                                                    setIsSheetOpen(true)
                                                }}
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-destructive hover:text-destructive"
                                                onClick={() => handleDelete(project._id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {projects.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-24 text-center">
                                            No projects found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
