import { Request, Response } from 'express';
import { z } from 'zod';
export declare const registerSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
        fullName: z.ZodString;
        roleName: z.ZodDefault<z.ZodOptional<z.ZodEnum<["Customer", "Merchant", "Charity", "Admin"]>>>;
        phoneNumber: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        email: string;
        password: string;
        fullName: string;
        roleName: "Customer" | "Merchant" | "Charity" | "Admin";
        phoneNumber?: string | undefined;
    }, {
        email: string;
        password: string;
        fullName: string;
        roleName?: "Customer" | "Merchant" | "Charity" | "Admin" | undefined;
        phoneNumber?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
        password: string;
        fullName: string;
        roleName: "Customer" | "Merchant" | "Charity" | "Admin";
        phoneNumber?: string | undefined;
    };
}, {
    body: {
        email: string;
        password: string;
        fullName: string;
        roleName?: "Customer" | "Merchant" | "Charity" | "Admin" | undefined;
        phoneNumber?: string | undefined;
    };
}>;
export declare const loginSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        email: string;
        password: string;
    }, {
        email: string;
        password: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
        password: string;
    };
}, {
    body: {
        email: string;
        password: string;
    };
}>;
export declare const registerUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const loginUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const logoutUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getCurrentUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
