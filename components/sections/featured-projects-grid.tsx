"use client";

import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
    IconArrowWaveRightUp,
    IconBoxAlignRightFilled,
    IconBoxAlignTopLeft,
    IconClipboardCopy,
    IconFileBroken,
    IconSignature,
    IconTableColumn,
    IconCode,
} from "@tabler/icons-react";
import { MoveRight } from "lucide-react";
import Link from "next/link";

interface Project {
    _id: string;
    title: string;
    description: string;
    featured: boolean;
    techStack: string[];
    slug: string;
    images?: string[];
}

export function FeaturedProjectsGrid({ projects }: { projects: Project[] }) {
    if (projects.length === 0) {
        return (
            <div className="text-center p-10 text-muted-foreground border border-dashed rounded-xl">
                No featured projects found. Add some in the Admin Dashboard!
            </div>
        )
    }

    return (
        <BentoGrid className="max-w-4xl mx-auto">
            {projects.map((project, i) => (
                <BentoGridItem
                    key={project._id}
                    title={project.title}
                    description={
                        <div className="flex flex-col gap-2">
                            <span className="line-clamp-2">{project.description}</span>
                            <div className="flex gap-1 flex-wrap mt-1">
                                {project.techStack.slice(0, 3).map(tech => (
                                    <span key={tech} className="text-[10px] px-1.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    }
                    header={
                        <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100 items-center justify-center overflow-hidden relative group border border-transparent hover:border-emerald-500/50 transition-colors duration-300">
                            {project.images && project.images[0] ? (
                                <img
                                    src={project.images[0]}
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                            ) : (
                                <IconCode className="w-16 h-16 opacity-20 text-neutral-300 dark:text-neutral-700/50 group-hover:text-emerald-500/50 transition-colors" />
                            )}
                            {/* Link overlay */}
                            <Link href={`/projects/${project.slug || project._id}`} className="absolute inset-0 z-10" />

                            {/* Gradient Overlay for Text Visibility or Effect */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </div>
                    }
                    icon={<IconClipboardCopy className="h-4 w-4 text-neutral-500" />}
                    className={i === 3 || i === 6 ? "md:col-span-2" : ""}
                />
            ))}
        </BentoGrid>
    );
}
