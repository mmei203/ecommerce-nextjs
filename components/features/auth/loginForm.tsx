"use client";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { authClient, signIn } from "@/lib/auth-client";
import { signInEmail } from "better-auth/api";
import { Eye, EyeClosedIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginForm() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const [showPassword, setShowPassword] = useState(true);

	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const router = useRouter()

	async function handleSubmit(e: FormEvent) {
		e.preventDefault();
		setError("");
		setLoading(true);

		const { error: authError } = await signIn.email(
			{ email, password },
			{
				async onSuccess(context) {
					const { data: session } = await authClient.getSession()

					if (session?.user.role === "admin") {
						router.push("/admin")
					} else {
						router.push("/")
					}
					router.refresh
				},
				onError(context) {
					setError(context.error.message || "Wrong email or password") 
				},
			},
		);
		setLoading(false)
	}
	return (
		<Card className="w-2xs lg:min-w-xl lg:p-10 p-4 py-6 rounded-2xl">
			<CardHeader>
				<h1 className="text-2xl lg:text-4xl font-bold">Login</h1>
				<p>Login to your account</p>
			</CardHeader>
			<CardContent>
				<form onSubmit={handleSubmit}>
					<div className="my-5">
						<label htmlFor="email" className="lg:text-xl font-bold">
							Email
						</label>
						<Input
							type="email"
							id="email"
							placeholder="johndoe@gmail.com"
							className="p-5 rounded-sm"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
					</div>
					<div>
						<label htmlFor="password" className="lg:text-xl font-bold">
							Password
						</label>
						<div className="flex items-center">
							<Input
								type={showPassword ? "password" : "text"}
								id="password"
								className="p-5 rounded-sm"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
							/>
							<Button
								className="p-5 rounded-sm"
								onClick={() => setShowPassword((prev) => !prev)}
							>
								{showPassword ? (
									<>
										<EyeClosedIcon className="size-5" />
									</>
								) : (
									<>
										<Eye className="size-5" />
									</>
								)}
							</Button>
						</div>
					</div>
					{error && <p className="text-destructive">{error}</p>}
					<Button
						type="submit"
						disabled={loading}
						className="mt-10 w-full p-6 font-semibold rounded-sm"
					>
						{loading ? "Logging in..." : "Login"}
					</Button>
				</form>
			</CardContent>
			<CardFooter className="flex-col">
				<p>
					Don&apos;t have an account?{" "}
					<Link href="/sign-up" className="underline">
						Click Here!
					</Link>
				</p>
				<Link
					href="/forgot-password"
					className="underline text-muted-foreground text-xs my-5"
				>
					Forgot password
				</Link>
			</CardFooter>
		</Card>
	);
}
