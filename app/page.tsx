import LoginForm from "@/components/features/auth/loginForm";
import Image from "next/image";

export default function Home() {
	return (
		<main className="min-h-screen flex flex-col items-center justify-center">
			<LoginForm />
		</main>
	);
}
