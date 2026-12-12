"use client"

import { Sidebar, SidebarHeader } from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";

export default function AdminSidebar() {
   const {data: session} = authClient.useSession()
   return (
      <Sidebar>
         <SidebarHeader>
            {session?.user.name ? <></> : <></>}
         </SidebarHeader>
      </Sidebar>
   )
}