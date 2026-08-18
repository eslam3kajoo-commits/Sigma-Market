import { Request, Response, NextFunction } from 'express';
/**
 * Role-Based Access Control (RBAC) Guard Middleware
 * Verifies that the authenticated user belongs to one of the specified allowed roles.
 */
export declare const requireRole: (...allowedRoles: string[]) => (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
/**
 * Resource Ownership Isolation Guard Middleware
 * Ensures a user can only access or modify resources matching their own userId or tenant ID.
 * Admins bypass this check to allow platform moderation.
 */
export declare const requireOwnership: (resourceUserIdParam?: string) => (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
