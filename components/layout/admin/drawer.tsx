import { LogoutButton } from "@/components/features/auth/LogoutButton";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Separator } from "@base-ui/react";
import {
	Menu,
	LayoutDashboardIcon,
	ShoppingBagIcon,
	ClipboardListIcon,
	HeadsetIcon,
	SettingsIcon,
} from "lucide-react";
import Link from "next/link";

export default function AdminDrawer() {
	return (
		<Drawer swipeDirection="down" showSwipeHandle>
			<DrawerTrigger render={<Button />}>
				<Menu className="size-8 stroke-2 text-white" />
			</DrawerTrigger>
			<DrawerContent className="pb-10 pt-5">
				<div className="py-1 px-4">
					<div className="">
						<Link href="/admin" className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
							>
								<LayoutDashboardIcon className="size-7 " /> Dashboard
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href="/admin/products" className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
							>
								<ShoppingBagIcon className="size-7 " /> Products
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href="/admin/invoices" className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
							>
								<ClipboardListIcon className="size-7 " /> Invoices
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href="/admin/support" className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
							>
								<HeadsetIcon className="size-7 " /> Chat
							</Button>
						</Link>
						<Separator />
					</div>
					<div className="">
						<Link href="/admin/setting" className="w-full ">
							<Button
								className="w-full p-6 justify-start gap-4 my-4"
								variant="ghost"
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
