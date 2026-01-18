"use client";

import Marquee from "@/components/ui/marquee";

const techStack = [
    { name: "React", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png" },
    { name: "Next.js", icon: "https://assets.vercel.com/image/upload/v1607554385/repositories/next-js/next-js.png" },
    { name: "TypeScript", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Typescript_logo_2020.svg/1200px-Typescript_logo_2020.svg.png" },
    { name: "Tailwind CSS", icon: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" },
    { name: "MongoDB", icon: "https://cdn.iconscout.com/icon/free/png-256/free-mongodb-3629020-3030245.png" },
    { name: "Node.js", icon: "https://cdn.iconscout.com/icon/free/png-256/free-node-js-1174925.png" },
    { name: "Shadcn UI", icon: "https://avatars.githubusercontent.com/u/139895814?s=200&v=4" },
    { name: "Framer Motion", icon: "https://pagepro.co/blog/wp-content/uploads/2020/03/framer-motion.png" },
];

export function TechStack() {
    return (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-background py-20 md:shadow-xl">
            <h2 className="text-center text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-600 dark:from-emerald-300 dark:to-green-500">
                Tech Stack
            </h2>
            <Marquee pauseOnHover className="[--duration:20s]">
                {techStack.map((tech) => (
                    <div key={tech.name} className="flex items-center gap-2 px-8">
                        <img src={tech.icon} alt={tech.name} className="h-12 w-12 object-contain grayscale hover:grayscale-0 transition-all duration-300" />
                        <span className="text-lg font-semibold text-muted-foreground">{tech.name}</span>
                    </div>
                ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>
        </div>
    );
}
