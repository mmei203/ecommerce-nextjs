import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
   try {
      const products = await prisma.products.findMany({
         orderBy: {createdAt: "desc"}
      })
      return NextResponse.json({data: products})
   } catch (error) {
      return NextResponse.json(
         { message: "Failed to fetch data" },
         {status: 500}
      )
   }
}