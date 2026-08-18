"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addressService = void 0;
const prisma_1 = require("../utils/prisma");
exports.addressService = {
    async getUserAddresses(userId) {
        return prisma_1.prisma.address.findMany({
            where: { userId },
            orderBy: { isDefault: 'desc' }
        });
    },
    async getAddressById(id) {
        return prisma_1.prisma.address.findUnique({
            where: { id }
        });
    },
    async createAddress(dto) {
        // If setting as default, unmark other addresses for this user
        if (dto.isDefault) {
            await prisma_1.prisma.address.updateMany({
                where: { userId: dto.userId },
                data: { isDefault: false }
            });
        }
        // Check if user has no addresses yet; make first address default automatically
        const existingCount = await prisma_1.prisma.address.count({ where: { userId: dto.userId } });
        const isDefault = existingCount === 0 ? true : Boolean(dto.isDefault);
        return prisma_1.prisma.address.create({
            data: {
                userId: dto.userId,
                street: dto.street,
                city: dto.city,
                state: dto.state,
                postalCode: dto.postalCode,
                country: dto.country || 'Saudi Arabia',
                isDefault
            }
        });
    },
    async updateAddress(id, userId, data) {
        if (data.isDefault) {
            await prisma_1.prisma.address.updateMany({
                where: { userId },
                data: { isDefault: false }
            });
        }
        return prisma_1.prisma.address.update({
            where: { id },
            data: {
                ...(data.street ? { street: data.street } : {}),
                ...(data.city ? { city: data.city } : {}),
                ...(data.state ? { state: data.state } : {}),
                ...(data.postalCode ? { postalCode: data.postalCode } : {}),
                ...(data.country ? { country: data.country } : {}),
                ...(data.isDefault !== undefined ? { isDefault: data.isDefault } : {})
            }
        });
    },
    async deleteAddress(id) {
        return prisma_1.prisma.address.delete({ where: { id } });
    },
    async setDefaultAddress(id, userId) {
        await prisma_1.prisma.address.updateMany({
            where: { userId },
            data: { isDefault: false }
        });
        return prisma_1.prisma.address.update({
            where: { id },
            data: { isDefault: true }
        });
    }
};
