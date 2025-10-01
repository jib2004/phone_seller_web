-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('USER', 'ADMIN');

-- CreateTable
CREATE TABLE "public"."ADMIN" (
    "id" TEXT NOT NULL,
    "fullname" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL DEFAULT 'ADMIN',
    "admin_reg_code" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ADMIN_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AdminPrefernces" (
    "id" TEXT NOT NULL,
    "adminId" TEXT NOT NULL,
    "email_notifications" BOOLEAN NOT NULL DEFAULT true,
    "order_notifications" BOOLEAN NOT NULL DEFAULT true,
    "low_stock_alerts" BOOLEAN NOT NULL DEFAULT true,
    "maintenance_mode" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminPrefernces_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PRODUCT" (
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

    CONSTRAINT "PRODUCT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ORDERS" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "totalPrice" DOUBLE PRECISION NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ORDERS_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ADMIN_email_key" ON "public"."ADMIN"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ADMIN_admin_reg_code_key" ON "public"."ADMIN"("admin_reg_code");

-- CreateIndex
CREATE UNIQUE INDEX "AdminPrefernces_adminId_key" ON "public"."AdminPrefernces"("adminId");

-- AddForeignKey
ALTER TABLE "public"."AdminPrefernces" ADD CONSTRAINT "AdminPrefernces_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "public"."ADMIN"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ORDERS" ADD CONSTRAINT "ORDERS_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."PRODUCT"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
