import { Request, Response } from 'express';
import { z } from 'zod';
export declare const updateUserStatusSchema: z.ZodObject<{
    body: z.ZodObject<{
        status: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        status: string;
    }, {
        status: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        status: string;
    };
}, {
    body: {
        status: string;
    };
}>;
export declare const commissionSchema: z.ZodObject<{
    body: z.ZodObject<{
        commissionRate: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        commissionRate: number;
    }, {
        commissionRate: number;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        commissionRate: number;
    };
}, {
    body: {
        commissionRate: number;
    };
}>;
export declare const getSystemMetrics: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getAdminUsersList: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const toggleUserStatus: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getPendingApprovals: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const setOrUpdateCommission: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getAuditLogs: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
