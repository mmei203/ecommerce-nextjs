import LoginForm from "@/components/features/auth/loginForm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false

export default async function LoginPage() {
	const session = await auth.api.getSession(
		{headers: await headers()}
	)

	if (session) {
		if (session.user.role === "admin") {
			redirect("/admin")
		}
		redirect("/")
	}

	return (
		<main className="min-h-screen flex flex-col items-center justify-center">
			<LoginForm />
		</main>
	);
}
