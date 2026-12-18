-- CreateEnum
CREATE TYPE "TipoHospedaje" AS ENUM ('NACIONAL', 'INTERNACIONAL');

-- AlterTable
ALTER TABLE "DetalleServicio" ADD COLUMN     "feeAgencia" DECIMAL(65,30) NOT NULL DEFAULT 0,
ADD COLUMN     "tipoHospedaje" "TipoHospedaje";

-- AlterTable
ALTER TABLE "Servicio" ADD COLUMN     "soportePagoUrl" TEXT;
