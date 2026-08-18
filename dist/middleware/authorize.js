"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireOwnership = exports.requireRole = void 0;
const response_1 = require("../utils/response");
/**
 * Role-Based Access Control (RBAC) Guard Middleware
 * Verifies that the authenticated user belongs to one of the specified allowed roles.
 */
const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Authentication required before authorization check.', 401);
        }
        if (!allowedRoles.includes(req.user.roleName)) {
            return (0, response_1.sendError)(res, `Access forbidden. Required role: ${allowedRoles.join(' or ')}`, 403);
        }
        return next();
    };
};
exports.requireRole = requireRole;
/**
 * Resource Ownership Isolation Guard Middleware
 * Ensures a user can only access or modify resources matching their own userId or tenant ID.
 * Admins bypass this check to allow platform moderation.
 */
const requireOwnership = (resourceUserIdParam = 'userId') => {
    return (req, res, next) => {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        // Admins have override access
        if (req.user.roleName === 'Admin') {
            return next();
        }
        const targetUserId = req.params[resourceUserIdParam] || req.body[resourceUserIdParam];
        if (targetUserId && targetUserId !== req.user.userId) {
            return (0, response_1.sendError)(res, 'Access denied. You can only manage your own account or resource.', 403);
        }
        return next();
    };
};
exports.requireOwnership = requireOwnership;
