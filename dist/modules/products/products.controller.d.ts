import { Request, Response } from 'express';
import { z } from 'zod';
export declare const createProductSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        description: z.ZodString;
        price: z.ZodNumber;
        barcode: z.ZodString;
        stock: z.ZodDefault<z.ZodNumber>;
        categoryId: z.ZodOptional<z.ZodString>;
        expiryDate: z.ZodOptional<z.ZodString>;
        alertDaysBefore: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        description: string;
        price: number;
        barcode: string;
        stock: number;
        alertDaysBefore: number;
        categoryId?: string | undefined;
        expiryDate?: string | undefined;
    }, {
        name: string;
        description: string;
        price: number;
        barcode: string;
        stock?: number | undefined;
        categoryId?: string | undefined;
        expiryDate?: string | undefined;
        alertDaysBefore?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        name: string;
        description: string;
        price: number;
        barcode: string;
        stock: number;
        alertDaysBefore: number;
        categoryId?: string | undefined;
        expiryDate?: string | undefined;
    };
}, {
    body: {
        name: string;
        description: string;
        price: number;
        barcode: string;
        stock?: number | undefined;
        categoryId?: string | undefined;
        expiryDate?: string | undefined;
        alertDaysBefore?: number | undefined;
    };
}>;
export declare const updateProductSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        price: z.ZodOptional<z.ZodNumber>;
        stock: z.ZodOptional<z.ZodNumber>;
        status: z.ZodOptional<z.ZodEnum<["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"]>>;
        categoryId: z.ZodOptional<z.ZodString>;
        expiryDate: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        status?: "AVAILABLE" | "OUT_OF_STOCK" | "DISCONTINUED" | undefined;
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        stock?: number | undefined;
        categoryId?: string | undefined;
        expiryDate?: string | undefined;
    }, {
        status?: "AVAILABLE" | "OUT_OF_STOCK" | "DISCONTINUED" | undefined;
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        stock?: number | undefined;
        categoryId?: string | undefined;
        expiryDate?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        status?: "AVAILABLE" | "OUT_OF_STOCK" | "DISCONTINUED" | undefined;
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        stock?: number | undefined;
        categoryId?: string | undefined;
        expiryDate?: string | undefined;
    };
}, {
    body: {
        status?: "AVAILABLE" | "OUT_OF_STOCK" | "DISCONTINUED" | undefined;
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        stock?: number | undefined;
        categoryId?: string | undefined;
        expiryDate?: string | undefined;
    };
}>;
export declare const getAllProducts: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getProductByBarcode: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getProductById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const createProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const deleteProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
