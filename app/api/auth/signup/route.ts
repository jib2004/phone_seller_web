import {prisma} from "@/lib/prismaConfig";
import { NextResponse,NextRequest } from "next/server"
import bcrypt from "bcrypt"

export async function POST(request: NextRequest,response:NextResponse){
    try {
        const {fullname,email,password,admin_reg_code}=await request.json();
        if(!fullname || !email || !password || !admin_reg_code){
            return NextResponse.json({message:"All fields are required"}, {status:400})
        }

        if(password.length<6){
            return NextResponse.json({message:"Password must be at least 6 characters"}, {status:400})
        }
        
        const hashedPassword=await bcrypt.hash(password,10);

        // Check if admin with the same email already exists
        const existingAdmin=await prisma.admin.findUnique({
            where:{
                email
            }
        })

        if(existingAdmin){
            return NextResponse.json({message:"Admin with this email already exists"}, {status:400})
        }

        const admin = await prisma.admin.create({
            data:{
                fullname,
                email,
                password:hashedPassword,
                admin_reg_code,
                preferences:{
                    create:{
                        email_notifications:true,
                        order_notifications:true,
                        low_stock_alerts:true,
                        maintenance_mode:false
                    }
                }

            },
            include:{
                preferences:true
            }
        })

        return NextResponse.json({message:"Admin registered successfully",data:admin}, {status:201})


    }catch (error) {
        return NextResponse.json({message:"Internal server error"}, {status:500})
    }
}


