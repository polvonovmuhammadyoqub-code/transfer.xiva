import { Request, Response } from 'express';
import { Transfer } from '../models/transfer';
import { transferService } from '../services/transferService';

// Get all transfers
export const getTransfers = async (req: Request, res: Response) => {
    try {
        const transfers = await transferService.getAllTransfers();
        res.status(200).json(transfers);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving transfers', error });
    }
};

// Create a new transfer
export const createTransfer = async (req: Request, res: Response) => {
    const transferData = req.body;

    try {
        const newTransfer = await transferService.createTransfer(transferData);
        res.status(201).json(newTransfer);
    } catch (error) {
        res.status(400).json({ message: 'Error creating transfer', error });
    }
};

// Get a transfer by ID
export const getTransferById = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const transfer = await transferService.getTransferById(id);
        if (transfer) {
            res.status(200).json(transfer);
        } else {
            res.status(404).json({ message: 'Transfer not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving transfer', error });
    }
};