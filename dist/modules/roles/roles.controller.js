"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllRoles = void 0;
const prisma_1 = require("../../utils/prisma");
const response_1 = require("../../utils/response");
const getAllRoles = async (req, res) => {
    try {
        const roles = await prisma_1.prisma.role.findMany({
            select: {
                id: true,
                name: true,
                description: true,
                permissions: true,
                _count: {
                    select: { users: true }
                }
            }
        });
        const formattedRoles = roles.map((r) => ({
            ...r,
            permissions: JSON.parse(r.permissions || '[]')
        }));
        return (0, response_1.sendSuccess)(res, 'Roles fetched successfully.', { roles: formattedRoles });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch system roles.', 500, error.message);
    }
};
exports.getAllRoles = getAllRoles;
