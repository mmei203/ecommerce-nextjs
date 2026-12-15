import { LogoutButton } from "@/components/features/auth/LogoutButton";
import Profile from "@/components/features/profiles";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
	Headset,
	History,
	LayoutDashboard,
	Mail,
	MessageCircleMore,
	Package2,
	ReceiptText,
	Settings2,
	Users,
} from "lucide-react";
import Link from "next/link";

export default async function AdminSidebar() {
	const adminBaseURI = "/admin";

	const contents = [
		{
			label: "MAIN CONTENT",
			items: [
				{
					title: "Dashboard",
					icon: <LayoutDashboard className="size-7" />,
					url: `${adminBaseURI}`,
				},
				{
					title: "Customers",
					icon: <Users className="size-7" />,
					url: `${adminBaseURI}/customers`,
				},
				{
					title: "Products",
					icon: <Package2 className="size-7" />,
					url: `${adminBaseURI}/products`,
				},
				{
					title: "Transactions",
					icon: <ReceiptText className="size-7" />,
					url: `${adminBaseURI}/transactions`,
				},
				{
					title: "History",
					icon: <History className="size-7" />,
					url: `${adminBaseURI}/history`,
				},
			],
		},
		{
			label: "SUPPORTS",
			items: [
				{
					title: "Chat",
					icon: <MessageCircleMore className="size-7" />,
					url: `${adminBaseURI}/chats`,
				},
				{
					title: "Support Tickets",
					icon: <Headset className="size-7" />,
					url: `${adminBaseURI}/supports`,
				},
				{
					title: "Email",
					icon: <Mail className="size-7" />,
					url: `${adminBaseURI}/emails`,
				},
			],
		},
		{
			label: "SETTINGS",
			items: [
				{
					title: "Settings",
					icon: <Settings2 className="size-7" />,
					url: `${adminBaseURI}/settings`,
				},
			],
		},
	];

	return (
		<Sidebar className="py-5 px-3">
			<Profile />
			<SidebarContent className="pt-3">
			{contents.map((content) => (
					<SidebarGroup key={content.label}>
						<SidebarGroupLabel>{content.label}</SidebarGroupLabel>
						<SidebarMenu>
							{content.items.map((item) => (
								<SidebarMenuItem key={item.title}>
									<Link href={item.url}>
										<Button
											variant="ghost"
											className="w-full py-7 px-5 flex justify-start gap-4"
										>
											{item.icon} {item.title}
										</Button>
									</Link>
								</SidebarMenuItem>
							))}
						</SidebarMenu>
						<Separator/>
				</SidebarGroup>
			))}
				<LogoutButton redirectTo="/login"/>
			</SidebarContent>
		</Sidebar>
	);
}
