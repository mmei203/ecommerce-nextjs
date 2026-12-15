"use client"
import { LogoutButton } from "@/components/features/auth/LogoutButton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { authClient } from "@/lib/auth-client";
import { Separator } from "@base-ui/react";
import {
	Menu,
	LayoutDashboardIcon,
	HeadsetIcon,
	SettingsIcon,
	Package2,
	ReceiptText,
	Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function AdminDrawer() {
	const adminBaseURI = "/admin"

	const [open, setOpen] = useState(false)
	const { data: session } = authClient.useSession();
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
				<div className="p-4 flex gap-5 mx-6 mt-5 border rounded-xl">
					<Avatar className="size-15">
						<AvatarFallback className="font-semibold text-primary text-lg">
							{session?.user.name?.slice(0, 2)}
						</AvatarFallback>
					</Avatar>
					<div>
						<h3 className="font-semibold text-primary">{session?.user.name}</h3>
						<p className="text-xs text-muted-foreground">
							{session?.user.email}
						</p>
					</div>
				</div>
				<div className="py-1 px-4">
					<div className="">
						<Link href={adminBaseURI} className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
								onClick={() => setOpen(false)}
							>
								<LayoutDashboardIcon className="size-7 " /> Dashboard
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href={adminBaseURI + "/customers"} className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
								onClick={() => setOpen(false)}
							>
								<Users className="size-7 " /> Customers
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href={adminBaseURI + "/products"} className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
								onClick={() => setOpen(false)}
							>
								<Package2 className="size-7 " /> Products
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href={adminBaseURI + "/transactions"} className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
								onClick={() => setOpen(false)}
							>
								<ReceiptText className="size-7 " /> Transactions
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href={adminBaseURI + "/chats"} className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
								onClick={() => setOpen(false)}
							>
								<HeadsetIcon className="size-7 " /> Chat
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href={adminBaseURI + "/settings"} className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
								onClick={() => setOpen(false)}
							>
								<SettingsIcon className="size-7 " /> Settings
							</Button>
						</Link>
					</div>
					<LogoutButton redirectTo={"/login"} />
				</div>
			</DrawerContent>
		</Drawer>
	);
}
