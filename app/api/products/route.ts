import { NextResponse } from "next/server";
import { prisma } from "@/lib/prismaConfig";

export const GET = async() =>{
    try {
        const products = await prisma.product.findMany()
        return NextResponse.json({message:"Products fetched successfully",data:products},{status:200})

    } catch (error) {
        return NextResponse.json({message:"Internal Server Error"},{status:500})
    }
}