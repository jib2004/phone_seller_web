import { NextResponse,NextRequest } from "next/server";
import { prisma } from "@/lib/prismaConfig";


export async function GET(request: NextRequest,{ params }: { params: { id: string } }) {
    try{
        const user = await prisma.admin.findUnique({
            where:{
                id:params.id
            },
            include:{
                preferences:true
            }
        })
        if(!user){
            return NextResponse.json({message:"User not found"}, {status:404})
        }
        return NextResponse.json({message:"User fetched successfully",data:user}, {status:200})
    }catch (error) {
        return NextResponse.json({message:"Internal server error"}, {status:500})
    }
}