"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const experienceSchema = z.object({
    company: z.string().min(2, { message: "Company name must be at least 2 characters." }),
    role: z.string().min(2, { message: "Role must be at least 2 characters." }),
    startDate: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid date" }),
    endDate: z.string().optional().refine((date) => !date || !isNaN(Date.parse(date)), { message: "Invalid date" }),
    description: z.string().optional(),
    logo: z.string().optional(),
})

type ExperienceFormValues = z.infer<typeof experienceSchema>

interface ExperienceFormProps {
    initialData?: ExperienceFormValues & { _id: string };
    onSuccess?: () => void;
}

export function ExperienceForm({ initialData, onSuccess }: ExperienceFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const defaultValues: Partial<ExperienceFormValues> = initialData
        ? {
            ...initialData,
            startDate: initialData.startDate ? new Date(initialData.startDate).toISOString().split('T')[0] : "",
            endDate: initialData.endDate ? new Date(initialData.endDate).toISOString().split('T')[0] : "",
        }
        : {
            company: "",
            role: "",
            startDate: "",
            endDate: "",
            description: "",
            logo: "",
        }

    const form = useForm<ExperienceFormValues>({
        resolver: zodResolver(experienceSchema),
        defaultValues,
    })

    async function onSubmit(data: ExperienceFormValues) {
        try {
            setLoading(true)
            const url = initialData ? `/api/experience/${initialData._id}` : "/api/experience"
            const method = initialData ? "PUT" : "POST"

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            if (!res.ok) throw new Error("Something went wrong")

            router.refresh()
            if (onSuccess) onSuccess()
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Company</FormLabel>
                            <FormControl>
                                <Input placeholder="Company Name" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Role</FormLabel>
                            <FormControl>
                                <Input placeholder="Software Engineer" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="startDate"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Start Date</FormLabel>
                                <FormControl>
                                    <Input type="date" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="endDate"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>End Date</FormLabel>
                                <FormControl>
                                    <Input type="date" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Describe your responsibilities..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {initialData ? "Update Experience" : "Add Experience"}
                </Button>
            </form>
        </Form>
    )
}
