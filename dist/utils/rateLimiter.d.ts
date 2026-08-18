import { Request, Response, NextFunction } from 'express';
/**
 * Custom Rate Limiter Middleware
 * @param windowMs Time frame in milliseconds (e.g. 15 minutes = 900000 ms)
 * @param maxLimit Maximum request attempts per window
 */
export declare const rateLimiter: (windowMs?: number, maxLimit?: number) => (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
