import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient, KYCStatus } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class KycService {
  async uploadDocument(customerId: string, documentType: string, fileUrl: string) {
    return prisma.kYCDocument.create({
      data: {
        customerId,
        documentType,
        fileUrl, // In production, this would be an S3 URI
        status: KYCStatus.PENDING,
      },
    });
  }

  async getPendingDocuments() {
    return prisma.kYCDocument.findMany({
      where: { status: KYCStatus.PENDING },
      include: { customer: true },
    });
  }

  async reviewDocument(documentId: string, status: KYCStatus, reviewedById: string, rejectionReason?: string) {
    const document = await prisma.kYCDocument.update({
      where: { id: documentId },
      data: {
        status,
        reviewedById,
        rejectionReason,
      },
    });

    // If approved, check if we should update the customer's overall KYC status
    if (status === KYCStatus.APPROVED) {
      await prisma.customer.update({
        where: { id: document.customerId },
        data: { kycVerified: true },
      });
    }

    return document;
  }
}
