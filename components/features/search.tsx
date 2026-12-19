import { SearchIcon } from "lucide-react";
import { Input } from "../ui/input";

export default function Search() {
   return (
      <div className="flex gap-2 mt-5 border-neutral-300 border-2 p-4 rounded-lg lg:w-1/2">
         <SearchIcon className="text-neutral-500"/>
         <Input type="search" placeholder="Search product..." className="border-none"/>
      </div>
   )
}