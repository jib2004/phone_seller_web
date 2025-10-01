import {prisma} from "@/lib/prismaConfig";
import { NextResponse,NextRequest } from "next/server"
import bcrypt from "bcrypt"
import { Role } from "@/app/generated/prisma"; 

export async function POST(request: NextRequest,response:NextResponse) {
    try {
        const {email,password}=await request.json();
        if(!email || !password){
            return NextResponse.json({message:"Email and password are required"}, {status:400})
        }

        const admin=await prisma.admin.findUnique({
            where:{
                email
            },
            include:{
                preferences:true
            }
        })

        if(!admin){
            return NextResponse.json({message:"Invalid email or password"}, {status:401})
        }
        const decryptedPassword=await bcrypt.compare(password,admin.password);

        if(!decryptedPassword){
            return NextResponse.json({message:"Invalid email or password"}, {status:401})
        }

        if(admin.role !== Role.ADMIN){
            return NextResponse.json({message:"Access denied. Admin privileges required."}, {status:403})
        }

        return NextResponse.json({message:"Sign in successful",data:admin}, {status:200})


    } catch (error) {
        return NextResponse.json({message:"Internal server error"}, {status:500})
    }
}