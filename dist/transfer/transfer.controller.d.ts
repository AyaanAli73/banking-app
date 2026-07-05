import { TransferService, TransferResult } from './transfer.service';
import { CreateTransferDto } from './dto/create-transfer.dto';
export declare class TransferController {
    private readonly transferService;
    private readonly logger;
    constructor(transferService: TransferService);
    createTransfer(dto: CreateTransferDto): Promise<{
        success: true;
        data: TransferResult;
    }>;
}
