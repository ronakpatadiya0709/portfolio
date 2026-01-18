import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User } from "lucide-react";
import connectDB from "@/lib/db";
import { Blog } from "@/lib/models";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = 'force-dynamic';

async function getPublishedPosts() {
    try {
        await connectDB();
        const posts = await Blog.find({ published: true }).sort({ createdAt: -1 }).lean();
        return posts.map((p: any) => ({
            ...p,
            _id: p._id.toString(),
            createdAt: p.createdAt?.toISOString(),
        }));
    } catch (error) {
        console.error("Failed to fetch posts:", error);
        return [];
    }
}

export default async function BlogPage() {
    const posts = await getPublishedPosts();

    return (
        <main className="min-h-screen bg-background py-20 px-4">
            <div className="container mx-auto max-w-5xl">
                <div className="mb-12">
                    <Link href="/">
                        <Button variant="ghost" className="gap-2 pl-0 hover:pl-2 transition-all">
                            <ArrowLeft className="h-4 w-4" /> Back to Home
                        </Button>
                    </Link>
                    <h1 className="text-4xl font-bold mt-4">Blog</h1>
                    <p className="text-muted-foreground mt-2">
                        Thoughts, tutorials, and insights.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {posts.map((post: any) => (
                        <Card key={post._id} className="flex flex-col h-full hover:shadow-lg transition-shadow border-none bg-muted/30">
                            <CardHeader>
                                {post.coverImage && (
                                    <img
                                        src={post.coverImage}
                                        alt={post.title}
                                        className="w-full h-48 object-cover rounded-md mb-4"
                                    />
                                )}
                                <CardTitle className="text-2xl leading-tight hover:text-primary transition-colors">
                                    <Link href={`/blog/${post.slug || post._id}`}>
                                        {post.title}
                                    </Link>
                                </CardTitle>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-3 w-3" /> {new Date(post.createdAt).toLocaleDateString()}
                                    </span>
                                    {/* Placeholder for author if we had one */}
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <p className="text-muted-foreground line-clamp-3">
                                    {post.content}
                                </p>
                            </CardContent>
                            <CardFooter className="flex flex-wrap gap-2">
                                {post.tags && post.tags.map((tag: string) => (
                                    <Badge key={tag} variant="secondary" className="text-xs">
                                        {tag}
                                    </Badge>
                                ))}
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {posts.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground border border-dashed rounded-xl">
                        No published posts found.
                    </div>
                )}
            </div>
        </main>
    );
}
