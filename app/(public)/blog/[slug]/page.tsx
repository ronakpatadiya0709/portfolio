import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import connectDB from "@/lib/db";
import { Blog } from "@/lib/models";
import { Badge } from "@/components/ui/badge";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

async function getPost(slug: string) {
    try {
        await connectDB();
        const post = await Blog.findOne({ slug, published: true }).lean() || await Blog.findById(slug).catch(() => null);

        if (!post) return null;

        return {
            ...post,
            _id: post._id.toString(),
            createdAt: post.createdAt?.toISOString(),
            updatedAt: post.updatedAt?.toISOString(),
        };
    } catch (error) {
        return null;
    }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post: any = await getPost(slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background py-20 px-4">
            <article className="container mx-auto max-w-3xl">
                <Link href="/blog">
                    <Button variant="ghost" className="gap-2 pl-0 mb-8 hover:pl-2 transition-all">
                        <ArrowLeft className="h-4 w-4" /> Back to Blog
                    </Button>
                </Link>

                <header className="mb-10 text-center">
                    {post.tags && (
                        <div className="flex justify-center gap-2 mb-4">
                            {post.tags.map((tag: string) => (
                                <Badge key={tag} variant="secondary">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    )}
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
                    <div className="flex justify-center items-center gap-4 text-muted-foreground text-sm">
                        <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" /> {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </header>

                {post.coverImage && (
                    <div className="mb-12 rounded-xl overflow-hidden shadow-lg">
                        <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-auto object-cover"
                        />
                    </div>
                )}

                <div className="prose dark:prose-invert prose-lg max-w-none whitespace-pre-wrap leading-loose text-foreground/90">
                    {post.content}
                </div>
            </article>
        </main>
    );
}
