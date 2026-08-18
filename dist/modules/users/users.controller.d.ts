import { Request, Response } from 'express';
import { z } from 'zod';
export declare const updateUserSchema: z.ZodObject<{
    body: z.ZodObject<{
        fullName: z.ZodOptional<z.ZodString>;
        phoneNumber: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        fullName?: string | undefined;
        phoneNumber?: string | undefined;
    }, {
        fullName?: string | undefined;
        phoneNumber?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        fullName?: string | undefined;
        phoneNumber?: string | undefined;
    };
}, {
    body: {
        fullName?: string | undefined;
        phoneNumber?: string | undefined;
    };
}>;
export declare const changeRoleSchema: z.ZodObject<{
    body: z.ZodObject<{
        roleName: z.ZodEnum<["Customer", "Merchant", "Charity", "Admin"]>;
    }, "strip", z.ZodTypeAny, {
        roleName: "Customer" | "Merchant" | "Charity" | "Admin";
    }, {
        roleName: "Customer" | "Merchant" | "Charity" | "Admin";
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        roleName: "Customer" | "Merchant" | "Charity" | "Admin";
    };
}, {
    body: {
        roleName: "Customer" | "Merchant" | "Charity" | "Admin";
    };
}>;
export declare const getAllUsers: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getUserById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateUserProfile: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateUserRole: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
