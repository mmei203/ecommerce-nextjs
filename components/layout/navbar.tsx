"use client";
import { auth } from "@/lib/auth";
import { Building2, ClipboardListIcon, HeadsetIcon, LayoutDashboardIcon, Menu, SettingsIcon, ShoppingBagIcon } from "lucide-react";
import Link from "next/link";
import {
	Drawer,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "../ui/drawer";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useMediaQuery } from "@/hooks/mediaQuery";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Separator } from "../ui/separator";

export default function Navbar() {
	const router = useRouter();
	const isDesktop = useMediaQuery("(min-width: 768px)");
	const { data: session, isPending } = authClient.useSession();
	return (
		<nav className="py-5 px-10 min-w-full bg-primary flex justify-between items-center">
			<Link href="/" className="flex gap-2 text-primary-foreground">
				<Building2 />
				<h1 className="font-bold">
					Commer<span className="text-chart-3">City</span>
				</h1>
			</Link>
			{!isDesktop ? (
				// MOBILE
				<>
					<Drawer swipeDirection="left">
						<DrawerTrigger render={<Button />}>
							<Menu className="size-8 stroke-2 text-white" />
						</DrawerTrigger>
						<DrawerContent>
							{session?.user.role === "admin" ? (
								<>
									<DrawerHeader className="bg-primary flex flex-row items-center gap-5 py-5">
										<Avatar size="lg" className="scale-125">
											<AvatarImage src={session.user.image || ""} />
											<AvatarFallback>{session.user.name[0]}</AvatarFallback>
										</Avatar>
										<div>
											<DrawerTitle className="text-primary-foreground font-semibold">
												Welcome Back, {session.user.name}
											</DrawerTitle>
											<DrawerDescription className="text-muted">
												{session.user.email}
											</DrawerDescription>
										</div>
									</DrawerHeader>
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
											<Separator />
										</div>
									</div>
								</>
							) : (
								<></>
							)}
						</DrawerContent>
					</Drawer>
				</>
			) : (
				// NON MOBILE
				<></>
			)}
		</nav>
	);
}
