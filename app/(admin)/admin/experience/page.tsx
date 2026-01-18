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
import { ExperienceForm } from "@/components/admin/experience-form"

interface Experience {
    _id: string;
    company: string;
    role: string;
    startDate: string;
    endDate?: string;
}

export default function ExperiencePage() {
    const [experiences, setExperiences] = useState<Experience[]>([])
    const [loading, setLoading] = useState(true)
    const [isSheetOpen, setIsSheetOpen] = useState(false)
    const [editingItem, setEditingItem] = useState<Experience | null>(null)

    const fetchExperience = async () => {
        try {
            const res = await fetch("/api/experience")
            const data = await res.json()
            setExperiences(data)
        } catch (error) {
            console.error("Failed to fetch experience", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchExperience()
    }, [])

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return
        try {
            const res = await fetch(`/api/experience/${id}`, { method: "DELETE" })
            if (res.ok) {
                setExperiences(experiences.filter((e) => e._id !== id))
            } else {
                const err = await res.json();
                alert(`Failed to delete: ${err.error}`);
            }
        } catch (error) {
            console.error(error)
            alert("Failed to delete experience. Check console.");
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Experience</h2>
                    <p className="text-muted-foreground">Manage your work history.</p>
                </div>
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        <Button onClick={() => setEditingItem(null)}>
                            <Plus className="mr-2 h-4 w-4" /> Add Experience
                        </Button>
                    </SheetTrigger>
                    <SheetContent className="w-[400px] sm:w-[540px]">
                        <SheetHeader>
                            <SheetTitle>{editingItem ? "Edit Experience" : "New Experience"}</SheetTitle>
                            <SheetDescription>
                                {editingItem ? "Update details." : "Add a new role."}
                            </SheetDescription>
                        </SheetHeader>
                        <div className="mt-6">
                            <ExperienceForm
                                initialData={editingItem as any}
                                onSuccess={() => {
                                    setIsSheetOpen(false)
                                    fetchExperience()
                                }}
                            />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>History</CardTitle>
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
                                    <TableHead>Company</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Period</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {experiences.map((item) => (
                                    <TableRow key={item._id}>
                                        <TableCell className="font-medium">{item.company}</TableCell>
                                        <TableCell>{item.role}</TableCell>
                                        <TableCell>
                                            {new Date(item.startDate).getFullYear()} -
                                            {item.endDate ? new Date(item.endDate).getFullYear() : ' Present'}
                                        </TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => {
                                                    setEditingItem(item)
                                                    setIsSheetOpen(true)
                                                }}
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-destructive hover:text-destructive"
                                                onClick={() => handleDelete(item._id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
