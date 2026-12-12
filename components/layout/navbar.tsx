"use client";
import {
	Building2
} from "lucide-react";
import Link from "next/link";
import { useMediaQuery } from "@/hooks/mediaQuery";
import { authClient } from "@/lib/auth-client";
import AdminDrawer from "./admin/drawer";
import { SidebarTrigger } from "../ui/sidebar";

export default function Navbar() {
	const isDesktop = useMediaQuery("(min-width: 768px)");
	const { data: session } = authClient.useSession();

	return (
		<nav className="py-5 px-10 min-w-full bg-primary flex justify-between lg:justify-end gap-5 lg:flex-row-reverse items-center">
			<Link href="/" className="flex gap-2 text-primary-foreground">
				<Building2 />
				<h1 className="font-bold">
					Commer<span className="text-chart-3">City</span>
				</h1>
			</Link>
			{!isDesktop ? (
				// MOBILE
				<>{session?.user.role === "admin" ? <AdminDrawer /> : <></>}</>
			) : (
					// NON MOBILE
					<><SidebarTrigger size='lg' variant='link' className='text-white hover:text-primary hover:bg-white'/></>
			)}
		</nav>
	);
}
