/*
  Warnings:

  - You are about to drop the column `creditoAgencia` on the `Servicio` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Servicio" DROP COLUMN "creditoAgencia",
ADD COLUMN     "fechaPagoCreditoAgencia" DATE;
