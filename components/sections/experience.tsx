import connectDB from "@/lib/db";
import { Experience } from "@/lib/models";
import { Timeline } from "@/components/ui/timeline";

export const dynamic = 'force-dynamic';

async function getExperience() {
    try {
        await connectDB();
        const data = await Experience.find({}).sort({ startDate: -1 }).lean();
        return data;
    } catch (error) {
        return [];
    }
}

export async function ExperienceSection() {
    const data = await getExperience();

    const timelineData = data.map((item: any) => ({
        title: `${new Date(item.startDate).getFullYear()} - ${item.endDate ? new Date(item.endDate).getFullYear() : 'Present'}`,
        content: (
            <div>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
                    {item.company} — {item.role}
                </p>
                <div className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8 leading-relaxed whitespace-pre-wrap">
                    {item.description}
                </div>
            </div>
        )
    }));

    if (timelineData.length === 0) return null;

    return (
        <div className="w-full">
            <Timeline data={timelineData} />
        </div>
    )
}
