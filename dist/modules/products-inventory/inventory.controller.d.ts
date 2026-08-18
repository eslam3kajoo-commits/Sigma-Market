import { Request, Response } from 'express';
import { z } from 'zod';
export declare const inventoryMovementSchema: z.ZodObject<{
    body: z.ZodObject<{
        productId: z.ZodString;
        type: z.ZodEnum<["ADD", "DEDUCT", "ADJUSTMENT"]>;
        quantity: z.ZodNumber;
        reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: "ADD" | "DEDUCT" | "ADJUSTMENT";
        quantity: number;
        productId: string;
        reason: string;
    }, {
        type: "ADD" | "DEDUCT" | "ADJUSTMENT";
        quantity: number;
        productId: string;
        reason: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        type: "ADD" | "DEDUCT" | "ADJUSTMENT";
        quantity: number;
        productId: string;
        reason: string;
    };
}, {
    body: {
        type: "ADD" | "DEDUCT" | "ADJUSTMENT";
        quantity: number;
        productId: string;
        reason: string;
    };
}>;
export declare const addInventoryMovement: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getInventoryList: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
