import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/admin/app-sidebar"
import { Separator } from "@/components/ui/separator"
import { ModeToggle } from "@/components/mode-toggle"
import { auth, signOut } from "@/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await auth();

    // Check if the user is authorized
    const adminEmail = process.env.ADMIN_EMAIL?.replace(/['"]+/g, '').trim().toLowerCase();

    // In NextAuth credentials flow, session.user.email is directly available
    if (adminEmail && session?.user?.email !== adminEmail) {
        return redirect("/");
    }

    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="flex-1 min-w-0 transition-all duration-300 ease-in-out bg-sidebar-accent/10">
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background sticky top-0 z-10 shadow-sm">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <div className="flex flex-1 items-center justify-between">
                        <h1 className="font-semibold text-lg hidden md:block">Dashboard</h1>
                        <div className="flex items-center gap-4 ml-auto">
                            <ModeToggle />
                            <form action={async () => {
                                'use strict';
                                "use server"
                                await signOut()
                            }}>
                                <Button variant="outline" size="sm">Sign Out</Button>
                            </form>
                        </div>
                    </div>
                </header>
                <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
                    {children}
                </div>
            </main>
        </SidebarProvider>
    )
}
