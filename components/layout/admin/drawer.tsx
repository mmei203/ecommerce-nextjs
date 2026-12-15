"use client"
import { LogoutButton } from "@/components/features/auth/LogoutButton";
import Profile from "@/components/features/profiles";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Separator } from "@base-ui/react";
import {
	Menu,
	LayoutDashboardIcon,
	HeadsetIcon,
	SettingsIcon,
	Package2,
	ReceiptText,
	Users,
	History,
	MessageCircleMoreIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function AdminDrawer() {
	const adminBaseURI = "/admin"

	const [open, setOpen] = useState(false)

	const contents = [
		{
			title: "Dashboard",
			icons: <LayoutDashboardIcon className="size-7" />,
			link: `${adminBaseURI}`,
		},
		{
			title: "Customers",
			icons: <Users className="size-7" />,
			link: `${adminBaseURI}/customers`,
		},
		{
			title: "Products",
			icons: <Package2 className="size-7" />,
			link: `${adminBaseURI}/products`,
		},
		{
			title: "Transactions",
			icons: <ReceiptText className="size-7" />,
			link: `${adminBaseURI}/transactions`,
		},
		{
			title: "History",
			icons: <History className="size-7" />,
			link: `${adminBaseURI}/history`,
		},
		{
			title: "Chat",
			icons: <MessageCircleMoreIcon className="size-7" />,
			link: `${adminBaseURI}/chats`,
		},
		{
			title: "Settings",
			icons: <SettingsIcon className="size-7" />,
			link: `${adminBaseURI}/settings`,
		},
	];
	return (
		<Drawer
			swipeDirection="down"
			showSwipeHandle
			open={open}
			onOpenChange={setOpen}
		>
			<DrawerTrigger render={<Button />}>
				<Menu className="size-8 stroke-2 text-white" />
			</DrawerTrigger>
			<DrawerContent className="pb-10 pt-5">
				<Profile/>
				<div className="py-1 px-4">
					{contents.map((item) => (
						<div key={item.title}>
							<Link href={item.link} className="w-full ">
								<Button
									className="w-full p-6 justify-start gap-4 my-4"
									variant="ghost"
									onClick={() => setOpen(false)}
								>
									{item.icons} {item.title}
								</Button>
							</Link>
							<Separator />
						</div>
					))}

					<LogoutButton redirectTo={"/login"} />
				</div>
			</DrawerContent>
		</Drawer>
	);
}
