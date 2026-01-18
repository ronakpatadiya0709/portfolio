import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Eye, Mail, MessageSquare, StickyNote } from "lucide-react";
import connectDB from "@/lib/db";
import { Project, Message, Blog } from "@/lib/models";

export const dynamic = 'force-dynamic';

async function getStats() {
    try {
        await connectDB();
        const projectCount = await Project.countDocuments();
        const messageCount = await Message.countDocuments();
        const blogCount = await Blog.countDocuments();
        const unreadMessages = await Message.countDocuments({ read: false });

        return {
            projects: projectCount,
            messages: messageCount,
            unreadMessages,
            blogs: blogCount
        };
    } catch (error) {
        return { projects: 0, messages: 0, unreadMessages: 0, blogs: 0 };
    }
}

export default async function AdminPage() {
    const stats = await getStats();

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.projects}</div>
                        <p className="text-xs text-muted-foreground">Portfolio items</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Messages</CardTitle>
                        <Mail className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.messages}</div>
                        <p className="text-xs text-muted-foreground">{stats.unreadMessages} unread</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Blog Posts</CardTitle>
                        <StickyNote className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.blogs}</div>
                        <p className="text-xs text-muted-foreground">Published & Drafts</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
