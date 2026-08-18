"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserRole = exports.updateUserProfile = exports.getUserById = exports.getAllUsers = exports.changeRoleSchema = exports.updateUserSchema = void 0;
const zod_1 = require("zod");
const prisma_1 = require("../../utils/prisma");
const response_1 = require("../../utils/response");
exports.updateUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        fullName: zod_1.z.string().min(2).optional(),
        phoneNumber: zod_1.z.string().optional()
    })
});
exports.changeRoleSchema = zod_1.z.object({
    body: zod_1.z.object({
        roleName: zod_1.z.enum(['Customer', 'Merchant', 'Charity', 'Admin'])
    })
});
const getAllUsers = async (req, res) => {
    try {
        const users = await prisma_1.prisma.user.findMany({
            select: {
                id: true,
                email: true,
                fullName: true,
                phoneNumber: true,
                status: true,
                role: {
                    select: { id: true, name: true, description: true }
                },
                createdAt: true
            },
            orderBy: { createdAt: 'desc' }
        });
        return (0, response_1.sendSuccess)(res, 'Users list retrieved successfully.', { users });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch users list.', 500, error.message);
    }
};
exports.getAllUsers = getAllUsers;
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await prisma_1.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                fullName: true,
                phoneNumber: true,
                status: true,
                role: {
                    select: { id: true, name: true, description: true }
                },
                addresses: true,
                createdAt: true
            }
        });
        if (!user) {
            return (0, response_1.sendError)(res, 'User not found.', 404);
        }
        return (0, response_1.sendSuccess)(res, 'User profile retrieved successfully.', { user });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to retrieve user profile.', 500, error.message);
    }
};
exports.getUserById = getUserById;
const updateUserProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { fullName, phoneNumber } = req.body;
        const updatedUser = await prisma_1.prisma.user.update({
            where: { id },
            data: {
                ...(fullName ? { fullName } : {}),
                ...(phoneNumber !== undefined ? { phoneNumber } : {})
            },
            select: {
                id: true,
                email: true,
                fullName: true,
                phoneNumber: true,
                status: true,
                updatedAt: true
            }
        });
        return (0, response_1.sendSuccess)(res, 'User profile updated successfully.', { user: updatedUser });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to update user profile.', 500, error.message);
    }
};
exports.updateUserProfile = updateUserProfile;
const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { roleName } = req.body;
        const targetRole = await prisma_1.prisma.role.findUnique({
            where: { name: roleName }
        });
        if (!targetRole) {
            return (0, response_1.sendError)(res, `Target role '${roleName}' not found.`, 404);
        }
        const updatedUser = await prisma_1.prisma.user.update({
            where: { id },
            data: { roleId: targetRole.id },
            select: {
                id: true,
                email: true,
                fullName: true,
                role: { select: { id: true, name: true } }
            }
        });
        return (0, response_1.sendSuccess)(res, `User role successfully updated to ${roleName}.`, { user: updatedUser });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to update user role.', 500, error.message);
    }
};
exports.updateUserRole = updateUserRole;
