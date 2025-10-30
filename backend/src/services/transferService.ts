import { Transfer } from '../models/transfer';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createTransfer = async (data: Transfer) => {
    const transfer = await prisma.transfer.create({
        data,
    });
    return transfer;
};

export const getTransfers = async () => {
    const transfers = await prisma.transfer.findMany();
    return transfers;
};

export const getTransferById = async (id: string) => {
    const transfer = await prisma.transfer.findUnique({
        where: { id },
    });
    return transfer;
};

export const updateTransfer = async (id: string, data: Partial<Transfer>) => {
    const transfer = await prisma.transfer.update({
        where: { id },
        data,
    });
    return transfer;
};

export const deleteTransfer = async (id: string) => {
    const transfer = await prisma.transfer.delete({
        where: { id },
    });
    return transfer;
};