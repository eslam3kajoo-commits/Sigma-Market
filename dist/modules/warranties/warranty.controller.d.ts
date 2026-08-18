import { Request, Response } from 'express';
import { z } from 'zod';
export declare const generateWarrantySchema: z.ZodObject<{
    body: z.ZodObject<{
        productId: z.ZodString;
        orderId: z.ZodString;
        durationMonths: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        productId: string;
        orderId: string;
        durationMonths: number;
    }, {
        productId: string;
        orderId: string;
        durationMonths?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        productId: string;
        orderId: string;
        durationMonths: number;
    };
}, {
    body: {
        productId: string;
        orderId: string;
        durationMonths?: number | undefined;
    };
}>;
export declare const createClaimSchema: z.ZodObject<{
    body: z.ZodObject<{
        warrantyId: z.ZodString;
        issueDescription: z.ZodString;
        claimType: z.ZodDefault<z.ZodEnum<["REPAIR", "REPLACEMENT"]>>;
    }, "strip", z.ZodTypeAny, {
        warrantyId: string;
        issueDescription: string;
        claimType: "REPAIR" | "REPLACEMENT";
    }, {
        warrantyId: string;
        issueDescription: string;
        claimType?: "REPAIR" | "REPLACEMENT" | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        warrantyId: string;
        issueDescription: string;
        claimType: "REPAIR" | "REPLACEMENT";
    };
}, {
    body: {
        warrantyId: string;
        issueDescription: string;
        claimType?: "REPAIR" | "REPLACEMENT" | undefined;
    };
}>;
export declare const updateClaimStatusSchema: z.ZodObject<{
    body: z.ZodObject<{
        claimStatus: z.ZodEnum<["PENDING", "APPROVED", "REJECTED", "COMPLETED"]>;
    }, "strip", z.ZodTypeAny, {
        claimStatus: "APPROVED" | "REJECTED" | "PENDING" | "COMPLETED";
    }, {
        claimStatus: "APPROVED" | "REJECTED" | "PENDING" | "COMPLETED";
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        claimStatus: "APPROVED" | "REJECTED" | "PENDING" | "COMPLETED";
    };
}, {
    body: {
        claimStatus: "APPROVED" | "REJECTED" | "PENDING" | "COMPLETED";
    };
}>;
export declare const generateWarranty: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const lookupWarranty: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const createWarrantyClaim: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateWarrantyClaimStatus: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
