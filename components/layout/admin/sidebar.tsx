import { LogoutButton } from "@/components/features/auth/LogoutButton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuItem, SidebarSeparator } from "@/components/ui/sidebar";
import { auth } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import { Headset, History, LayoutDashboard, Mail, MessageCircleMore, Package2, ReceiptText, Settings2, Users } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";

export default async function AdminSidebar() {
	const adminBaseURI = "/admin"
	const session = await auth.api.getSession({
			headers: await headers(),
		});
	return (
		<Sidebar className="py-5 px-3">
			<SidebarHeader className="flex flex-row items-center p-5 border rounded-xl">
				<Avatar className="size-15">
					<AvatarFallback className="font-semibold text-primary text-lg">
						{session?.user.name?.slice(0, 2)}
					</AvatarFallback>
				</Avatar>
				<div>
					<h3 className="font-semibold text-primary">{session?.user.name}</h3>
					<p className="text-xs text-muted-foreground">{session?.user.email}</p>
				</div>
			</SidebarHeader>
			<SidebarContent className="pt-3">
				<SidebarGroup>
					<SidebarGroupLabel>MAIN CONTENT</SidebarGroupLabel>
					<SidebarMenu>
						<SidebarMenuItem>
							<Link href={adminBaseURI}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<LayoutDashboard className="size-7" /> Dashboard
								</Button>
							</Link>
						</SidebarMenuItem>
						<SidebarMenuItem>
							<Link href={adminBaseURI + "/customers"}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<Users className="size-7" /> Customers
								</Button>
							</Link>
						</SidebarMenuItem>
						<SidebarMenuItem>
							<Link href={adminBaseURI + "/products"}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<Package2 className="size-7" /> Products
								</Button>
							</Link>
						</SidebarMenuItem>
						<SidebarMenuItem>
							<Link href={adminBaseURI + "/transactions"}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<ReceiptText className="size-7" /> Transactions
								</Button>
							</Link>
						</SidebarMenuItem>
						<SidebarMenuItem>
							<Link href={adminBaseURI + "/history"}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<History className="size-7" /> History
								</Button>
							</Link>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarGroup>
				<Separator />
				<SidebarGroup className="pt-3">
					<SidebarGroupLabel>SUPPORT</SidebarGroupLabel>
					<SidebarMenu>
						<SidebarMenuItem>
							<Link href={adminBaseURI + "/chats"}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<MessageCircleMore className="size-7" /> Chat
								</Button>
							</Link>
						</SidebarMenuItem>
						<SidebarMenuItem>
							<Link href={adminBaseURI + "/supports"}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<Headset className="size-7" /> Support Ticket
								</Button>
							</Link>
						</SidebarMenuItem>
						<SidebarMenuItem>
							<Link href={adminBaseURI + "/emails"}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<Mail className="size-7" /> Email
								</Button>
							</Link>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarGroup>
				<Separator />
				<SidebarGroup className="pt-3">
					<SidebarGroupLabel>SETTINGS</SidebarGroupLabel>
					<SidebarMenu>
						<SidebarMenuItem>
							<Link href={adminBaseURI + "/settings"}>
								<Button
									variant="ghost"
									className="w-full py-7 px-5 flex justify-start gap-4"
								>
									<Settings2 className="size-7" /> Settings
								</Button>
							</Link>
						</SidebarMenuItem>
						<SidebarMenuItem>
							<LogoutButton redirectTo={"/login"} />
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>
		</Sidebar>
	);
}
