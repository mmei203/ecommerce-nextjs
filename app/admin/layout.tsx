export const instant = false;

import AdminSidebar from "@/components/layout/admin/sidebar";
import Navbar from "@/components/layout/navbar";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session?.user) {
		redirect("/login");
	}

	const role = (session.user as { role?: string }).role;

	if (role !== "admin") {
		redirect("/");
	}

	return (
		<div>
			<SidebarProvider className="bg-white">
				<AdminSidebar />
				<SidebarInset>
					<header className="shrink-0">
						<Navbar />
					</header>

					<main className="min-w-full min-h-full">{children}</main>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
