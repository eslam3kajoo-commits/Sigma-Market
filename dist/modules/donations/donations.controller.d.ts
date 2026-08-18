import { Request, Response } from 'express';
import { z } from 'zod';
export declare const requestDonationSchema: z.ZodObject<{
    body: z.ZodObject<{
        productId: z.ZodString;
        quantity: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        quantity: number;
        productId: string;
    }, {
        quantity: number;
        productId: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        quantity: number;
        productId: string;
    };
}, {
    body: {
        quantity: number;
        productId: string;
    };
}>;
export declare const requestDonation: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getDonations: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
