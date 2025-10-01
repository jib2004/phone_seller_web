/*
  Warnings:

  - You are about to drop the `ADMIN` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ORDERS` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PRODUCT` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."AdminPrefernces" DROP CONSTRAINT "AdminPrefernces_adminId_fkey";

-- DropForeignKey
ALTER TABLE "public"."ORDERS" DROP CONSTRAINT "ORDERS_productId_fkey";

-- DropTable
DROP TABLE "public"."ADMIN";

-- DropTable
DROP TABLE "public"."ORDERS";

-- DropTable
DROP TABLE "public"."PRODUCT";

-- CreateTable
CREATE TABLE "public"."Admin" (
    "id" TEXT NOT NULL,
    "fullname" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL DEFAULT 'ADMIN',
    "admin_reg_code" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Product" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" DOUBLE PRECISION,
    "originalPrice" DOUBLE PRECISION NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "memory" TEXT NOT NULL,
    "storage" TEXT NOT NULL,
    "camera" TEXT NOT NULL,
    "battery" TEXT NOT NULL,
    "operatingSystem" TEXT NOT NULL,
    "display" TEXT NOT NULL,
    "processor" TEXT NOT NULL,
    "color" TEXT[],
    "instock" BOOLEAN NOT NULL DEFAULT true,
    "rating" DOUBLE PRECISION[] DEFAULT ARRAY[]::DOUBLE PRECISION[],
    "numReviews" INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Orders" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "totalPrice" DOUBLE PRECISION NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Orders_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "public"."Admin"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_admin_reg_code_key" ON "public"."Admin"("admin_reg_code");

-- CreateIndex
CREATE UNIQUE INDEX "Product_name_brand_storage_color_price_key" ON "public"."Product"("name", "brand", "storage", "color", "price");

-- AddForeignKey
ALTER TABLE "public"."AdminPrefernces" ADD CONSTRAINT "AdminPrefernces_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "public"."Admin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Orders" ADD CONSTRAINT "Orders_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
