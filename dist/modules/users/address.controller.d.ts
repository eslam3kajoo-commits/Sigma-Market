import { Request, Response } from 'express';
import { z } from 'zod';
export declare const createAddressSchema: z.ZodObject<{
    body: z.ZodObject<{
        street: z.ZodString;
        city: z.ZodString;
        state: z.ZodString;
        postalCode: z.ZodString;
        country: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        isDefault: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    }, "strip", z.ZodTypeAny, {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
        isDefault: boolean;
    }, {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country?: string | undefined;
        isDefault?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
        isDefault: boolean;
    };
}, {
    body: {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country?: string | undefined;
        isDefault?: boolean | undefined;
    };
}>;
export declare const updateAddressSchema: z.ZodObject<{
    body: z.ZodObject<{
        street: z.ZodOptional<z.ZodString>;
        city: z.ZodOptional<z.ZodString>;
        state: z.ZodOptional<z.ZodString>;
        postalCode: z.ZodOptional<z.ZodString>;
        country: z.ZodOptional<z.ZodString>;
        isDefault: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        street?: string | undefined;
        city?: string | undefined;
        state?: string | undefined;
        postalCode?: string | undefined;
        country?: string | undefined;
        isDefault?: boolean | undefined;
    }, {
        street?: string | undefined;
        city?: string | undefined;
        state?: string | undefined;
        postalCode?: string | undefined;
        country?: string | undefined;
        isDefault?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        street?: string | undefined;
        city?: string | undefined;
        state?: string | undefined;
        postalCode?: string | undefined;
        country?: string | undefined;
        isDefault?: boolean | undefined;
    };
}, {
    body: {
        street?: string | undefined;
        city?: string | undefined;
        state?: string | undefined;
        postalCode?: string | undefined;
        country?: string | undefined;
        isDefault?: boolean | undefined;
    };
}>;
export declare const getUserAddresses: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const addAddress: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateAddress: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const deleteAddress: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const setDefaultAddress: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
