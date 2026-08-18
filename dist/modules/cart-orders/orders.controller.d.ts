import { Request, Response } from 'express';
import { z } from 'zod';
export declare const createOrderSchema: z.ZodObject<{
    body: z.ZodObject<{
        addressId: z.ZodOptional<z.ZodString>;
        items: z.ZodArray<z.ZodObject<{
            productId: z.ZodString;
            quantity: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            quantity: number;
            productId: string;
        }, {
            quantity: number;
            productId: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        items: {
            quantity: number;
            productId: string;
        }[];
        addressId?: string | undefined;
    }, {
        items: {
            quantity: number;
            productId: string;
        }[];
        addressId?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        items: {
            quantity: number;
            productId: string;
        }[];
        addressId?: string | undefined;
    };
}, {
    body: {
        items: {
            quantity: number;
            productId: string;
        }[];
        addressId?: string | undefined;
    };
}>;
export declare const createOrder: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getOrders: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getOrderById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
