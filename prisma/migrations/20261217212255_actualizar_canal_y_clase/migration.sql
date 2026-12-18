/*
  Warnings:

  - Changed the type of `canalVenta` on the `Tiquete` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `clase` on the `Tiquete` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "ClaseTiquete" AS ENUM ('ECONOMICA', 'PREMIUM_ECONOMY', 'EJECUTIVA');

-- AlterTable
ALTER TABLE "Tiquete" DROP COLUMN "canalVenta",
ADD COLUMN     "canalVenta" TEXT NOT NULL,
DROP COLUMN "clase",
ADD COLUMN     "clase" "ClaseTiquete" NOT NULL;

-- DropEnum
DROP TYPE "CanalVenta";
