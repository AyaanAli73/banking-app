import { PrismaService } from '../prisma/prisma.service';
import { CreateTransferDto } from './dto/create-transfer.dto';
export interface TransferResult {
    debitTransactionId: string;
    creditTransactionId: string;
    amount: string;
    currency: string;
    senderBalanceAfter: string;
    receiverBalanceAfter: string;
    settledAt: Date;
}
export declare class TransferService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    executeTransfer(dto: CreateTransferDto): Promise<TransferResult>;
}
