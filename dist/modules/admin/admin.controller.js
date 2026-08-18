"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAuditLogs = exports.setOrUpdateCommission = exports.getPendingApprovals = exports.toggleUserStatus = exports.getAdminUsersList = exports.getSystemMetrics = exports.commissionSchema = exports.updateUserStatusSchema = void 0;
const zod_1 = require("zod");
const adminService_1 = require("../../services/adminService");
const userService_1 = require("../../services/userService");
const prisma_1 = require("../../utils/prisma");
const response_1 = require("../../utils/response");
const auditLogger_1 = require("../../utils/auditLogger");
exports.updateUserStatusSchema = zod_1.z.object({
    body: zod_1.z.object({
        status: zod_1.z.string()
    })
});
exports.commissionSchema = zod_1.z.object({
    body: zod_1.z.object({
        commissionRate: zod_1.z.number().min(0).max(1)
    })
});
const getSystemMetrics = async (req, res) => {
    try {
        const metrics = await adminService_1.adminService.getSystemMetrics();
        return (0, response_1.sendSuccess)(res, 'System telemetry metrics retrieved.', { metrics });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to retrieve system metrics.', 500, error.message);
    }
};
exports.getSystemMetrics = getSystemMetrics;
const getAdminUsersList = async (req, res) => {
    try {
        const { role, status, search } = req.query;
        const where = {};
        if (role) {
            where.role = { name: String(role) };
        }
        if (status) {
            where.status = String(status);
        }
        if (search) {
            where.OR = [
                { email: { contains: String(search) } },
                { fullName: { contains: String(search) } }
            ];
        }
        const users = await prisma_1.prisma.user.findMany({
            where,
            select: {
                id: true,
                email: true,
                fullName: true,
                phoneNumber: true,
                status: true,
                role: { select: { id: true, name: true, description: true } },
                createdAt: true,
                updatedAt: true
            },
            orderBy: { createdAt: 'desc' }
        });
        return (0, response_1.sendSuccess)(res, 'Admin users list retrieved.', { users });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch admin users list.', 500, error.message);
    }
};
exports.getAdminUsersList = getAdminUsersList;
const toggleUserStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const targetUser = await prisma_1.prisma.user.findUnique({ where: { id } });
        if (!targetUser) {
            return (0, response_1.sendError)(res, 'Target user not found.', 404);
        }
        const updatedUser = await userService_1.userService.updateUserStatus(id, status);
        // Also update merchant profile if exists
        await prisma_1.prisma.merchantProfile.updateMany({
            where: { userId: id },
            data: { status: status === 'ACTIVE' ? 'APPROVED' : status === 'SUSPENDED' ? 'REJECTED' : status }
        });
        // Audit Log critical administrative action
        await auditLogger_1.auditLogger.log('USER_STATUS_TOGGLE', req.user?.userId || 'SYSTEM', {
            targetUserId: id,
            newStatus: status
        }, req.ip);
        return (0, response_1.sendSuccess)(res, `User status updated to ${status}.`, { user: updatedUser });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to update user status.', 500, error.message);
    }
};
exports.toggleUserStatus = toggleUserStatus;
const getPendingApprovals = async (req, res) => {
    try {
        const pendingProfiles = await prisma_1.prisma.merchantProfile.findMany({
            where: { status: 'PENDING' },
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        phoneNumber: true,
                        status: true,
                        role: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        return (0, response_1.sendSuccess)(res, 'Pending merchant & charity approvals retrieved.', { approvals: pendingProfiles });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to retrieve pending approvals.', 500, error.message);
    }
};
exports.getPendingApprovals = getPendingApprovals;
const setOrUpdateCommission = async (req, res) => {
    try {
        const { commissionRate } = req.body;
        const setting = await prisma_1.prisma.systemSetting.upsert({
            where: { settingKey: 'PLATFORM_COMMISSION' },
            update: { commissionRate },
            create: { settingKey: 'PLATFORM_COMMISSION', commissionRate }
        });
        await auditLogger_1.auditLogger.log('UPDATE_COMMISSION_RATE', req.user?.userId || 'SYSTEM', {
            commissionRate
        }, req.ip);
        return (0, response_1.sendSuccess)(res, 'Platform commission rate updated successfully.', { setting });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to update commission rate.', 500, error.message);
    }
};
exports.setOrUpdateCommission = setOrUpdateCommission;
const getAuditLogs = async (req, res) => {
    try {
        const logs = await prisma_1.prisma.auditLog.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        email: true,
                        fullName: true
                    }
                }
            },
            orderBy: { timestamp: 'desc' },
            take: 100
        });
        return (0, response_1.sendSuccess)(res, 'Audit logs retrieved successfully.', { logs });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch audit logs.', 500, error.message);
    }
};
exports.getAuditLogs = getAuditLogs;
