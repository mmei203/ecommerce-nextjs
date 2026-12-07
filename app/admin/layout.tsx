export const instant = false;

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

	return <main>{children}</main>;
}
