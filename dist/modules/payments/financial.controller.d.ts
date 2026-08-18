import { Request, Response } from 'express';
import { z } from 'zod';
export declare const mockCheckoutSchema: z.ZodObject<{
    body: z.ZodObject<{
        orderId: z.ZodString;
        paymentMethod: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        orderId: string;
        paymentMethod: string;
    }, {
        orderId: string;
        paymentMethod?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        orderId: string;
        paymentMethod: string;
    };
}, {
    body: {
        orderId: string;
        paymentMethod?: string | undefined;
    };
}>;
export declare const assignDeliverySchema: z.ZodObject<{
    body: z.ZodObject<{
        orderId: z.ZodString;
        driverName: z.ZodString;
        driverPhone: z.ZodString;
        deliveryStatus: z.ZodDefault<z.ZodEnum<["ASSIGNED", "OUT_FOR_DELIVERY", "DELIVERED"]>>;
    }, "strip", z.ZodTypeAny, {
        orderId: string;
        driverName: string;
        driverPhone: string;
        deliveryStatus: "ASSIGNED" | "OUT_FOR_DELIVERY" | "DELIVERED";
    }, {
        orderId: string;
        driverName: string;
        driverPhone: string;
        deliveryStatus?: "ASSIGNED" | "OUT_FOR_DELIVERY" | "DELIVERED" | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        orderId: string;
        driverName: string;
        driverPhone: string;
        deliveryStatus: "ASSIGNED" | "OUT_FOR_DELIVERY" | "DELIVERED";
    };
}, {
    body: {
        orderId: string;
        driverName: string;
        driverPhone: string;
        deliveryStatus?: "ASSIGNED" | "OUT_FOR_DELIVERY" | "DELIVERED" | undefined;
    };
}>;
export declare const mockCheckout: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getMerchantPayouts: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const assignDelivery: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
