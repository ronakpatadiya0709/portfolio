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
    FormDescription,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

const blogSchema = z.object({
    title: z.string().min(2, { message: "Title must be at least 2 characters." }),
    slug: z.string().min(2, { message: "Slug must be at least 2 characters." }),
    content: z.string().min(10, { message: "Content must be at least 10 characters." }),
    coverImage: z.string().optional(),
    tags: z.string().optional(),
    published: z.boolean(),
})

type BlogFormValues = z.infer<typeof blogSchema>

interface BlogFormProps {
    initialData?: BlogFormValues & { _id: string, tags: string[] };
    onSuccess?: () => void;
}

export function BlogForm({ initialData, onSuccess }: BlogFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const defaultValues: Partial<BlogFormValues> = initialData
        ? {
            ...initialData,
            tags: initialData.tags?.join(", "),
        }
        : {
            title: "",
            slug: "",
            content: "",
            coverImage: "",
            tags: "",
            published: false,
        }

    const form = useForm<BlogFormValues>({
        resolver: zodResolver(blogSchema),
        defaultValues,
    })

    const generateSlug = (title: string) => {
        if (!initialData) {
            const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
            form.setValue("slug", slug);
        }
    }

    async function onSubmit(data: BlogFormValues) {
        try {
            setLoading(true)
            const url = initialData ? `/api/blog/${initialData._id}` : "/api/blog"
            const method = initialData ? "PUT" : "POST"

            const formattedData = {
                ...data,
                tags: data.tags
                    ? data.tags.split(",").map(t => t.trim()).filter(Boolean)
                    : [],
            }

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formattedData),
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
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Title</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Blog Post Title"
                                    {...field}
                                    onChange={(e) => {
                                        field.onChange(e);
                                        generateSlug(e.target.value);
                                    }}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Slug</FormLabel>
                            <FormControl>
                                <Input placeholder="post-url-slug" {...field} />
                            </FormControl>
                            <FormDescription>Unique identifier for the URL.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Content</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Markdown content..." className="min-h-[200px] font-mono" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="coverImage"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Cover Image URL</FormLabel>
                            <FormControl>
                                <Input placeholder="https://..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="tags"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tags</FormLabel>
                            <FormControl>
                                <Input placeholder="React, Next.js, Tutorial" {...field} />
                            </FormControl>
                            <FormDescription>Comma separated tags.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="published"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                    checked={!!field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>
                                    Published
                                </FormLabel>
                                <FormDescription>
                                    This post will be visible to the public.
                                </FormDescription>
                            </div>
                        </FormItem>
                    )}
                />
                <Button type="submit" disabled={loading} className="w-full">
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {initialData ? "Update Post" : "Create Post"}
                </Button>
            </form>
        </Form>
    )
}
