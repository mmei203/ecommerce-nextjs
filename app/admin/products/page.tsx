import Search from "@/components/features/search";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
   
   return (
			<main className="p-10">
				<h1 className="text-xl font-bold">Product List</h1>
				{/* List */}
				<section className="bg-white p-5 mt-5 rounded-xl ">
					<div className="lg:flex lg:justify-between">
						<div className="">
							<h2 className="text-lg font-semibold">Product List</h2>
							<p className="text-sm text-muted-foreground">
								Manage your store's product here!
							</p>
						</div>
						<Link href="products/add-product">
							<Button className="bg-secondary text-white font-semibold p-6 rounded-md mt-5" variant='secondary'>
								<Plus /> Add Products
							</Button>
						</Link>
            </div>
            <Separator className='my-5'/>
					<div className="">
						<Search />
					</div>
				</section>
			</main>
		);
}