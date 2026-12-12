"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton({
	redirectTo = "/login",
}: {
	redirectTo: string;
}) {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	async function handleLogout() {
		setLoading(true);

		await authClient.signOut({
			fetchOptions: {
				onSuccess(context) {
					router.push(redirectTo);
					router.refresh();
				},
				onError(context) {
					setLoading(false);
					setError(context.error.message || "Failed to logout");
				},
			},
		});
	}

	return (
		<Button
			variant="destructive"
			className="w-full p-8 my-5"
			onClick={handleLogout}
			disabled={loading}
		>
			<LogOutIcon className="size-7 mr-4" /> Log Out
		</Button>
	);
}
