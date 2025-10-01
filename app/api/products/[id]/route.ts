import { NextResponse,NextRequest } from "next/server";
import { prisma } from "@/lib/prismaConfig";

export const POST = async(request:NextRequest,{ params }: { params: { id: string } }) =>{
    try {
        const {
            name,
            description,
            price ,
            originalPrice, 
            imageUrl ,
            brand ,
            memory ,
            storage ,
            camera ,
            battery ,
            operatingSystem, 
            display ,
            processor, 
            color ,
            instock, 
            rating ,
            numReviews 
        } = await request.json()

        if(!name|| !description || !originalPrice || !imageUrl || !brand || !storage){
            return NextResponse.json({message:"Internal Server Error"},{status:500})
        }
        const admin = await prisma.admin.findFirst({
            where:{
                id:params.id,
                role:"ADMIN"
            }
        })

        if(admin){
            await prisma.product.create({
            data:{
                name,
                description,
                price ,
                originalPrice, 
                imageUrl ,
                brand ,
                memory ,
                storage ,
                camera ,
                battery ,
                operatingSystem, 
                display ,
                processor, 
                color ,
                instock, 
                rating ,
                numReviews 
            }
        })
        return NextResponse.json({message:"Product Successfully Created"},{status:201})
        }else{
            NextResponse.json({message:"Unauthorized "},{status:401})
        }
    } catch (error) {
        return NextResponse.json({message:"Internal Server Error"},{status:500})
    }
}