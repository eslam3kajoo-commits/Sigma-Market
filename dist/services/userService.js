"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const prisma_1 = require("../utils/prisma");
exports.userService = {
    async getUserById(id) {
        return prisma_1.prisma.user.findUnique({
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
                createdAt: true,
                updatedAt: true
            }
        });
    },
    async updateUserProfile(id, data) {
        return prisma_1.prisma.user.update({
            where: { id },
            data: {
                ...(data.fullName ? { fullName: data.fullName } : {}),
                ...(data.phoneNumber !== undefined ? { phoneNumber: data.phoneNumber } : {})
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
    },
    async updateUserStatus(id, status) {
        return prisma_1.prisma.user.update({
            where: { id },
            data: { status },
            select: {
                id: true,
                email: true,
                fullName: true,
                status: true
            }
        });
    }
};
