import connectDB from "@/lib/db";
import { Project } from "@/lib/models";
import { FeaturedProjectsGrid } from "./featured-projects-grid";

export const dynamic = 'force-dynamic';

async function getFeaturedProjects() {
    try {
        await connectDB();
        const projects = await Project.find({ featured: true })
            .sort({ order: 1, createdAt: -1 })
            .limit(7)
            .lean();

        return projects.map((p: any) => ({
            ...p,
            _id: p._id.toString(),
            createdAt: p.createdAt?.toISOString(),
            updatedAt: p.updatedAt?.toISOString(),
        }));
    } catch (error) {
        console.error("Failed to fetch featured projects:", error);
        return [];
    }
}

export async function FeaturedProjects() {
    const projects = await getFeaturedProjects();

    return <FeaturedProjectsGrid projects={projects} />;
}
