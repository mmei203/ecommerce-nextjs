"use client"
import { Avatar, AvatarFallback } from "../ui/avatar";
import { User } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function Profile() {
	const { data: session } = authClient.useSession();
   return (
			<div className="p-4 flex gap-5 mx-6 mt-5 lg:m-0 border rounded-xl">
				<Avatar className="size-15">
					<AvatarFallback className="font-semibold text-primary text-lg">
						{session?.user.name.slice(0,2) || <User/>}
					</AvatarFallback>
				</Avatar>
				<div>
					<h3 className="font-semibold text-primary">{session?.user.name}</h3>
					<p className="text-xs text-muted-foreground">{session?.user.email}</p>
				</div>
			</div>
		);
}