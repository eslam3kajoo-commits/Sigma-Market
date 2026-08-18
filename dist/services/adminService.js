"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminService = void 0;
const prisma_1 = require("../utils/prisma");
exports.adminService = {
    async getSystemMetrics() {
        const [totalUsers, totalMerchants, totalCustomers, totalCharities, totalProducts, totalOrders, totalDonations] = await Promise.all([
            prisma_1.prisma.user.count(),
            prisma_1.prisma.user.count({ where: { role: { name: 'Merchant' } } }),
            prisma_1.prisma.user.count({ where: { role: { name: 'Customer' } } }),
            prisma_1.prisma.user.count({ where: { role: { name: 'Charity' } } }),
            prisma_1.prisma.product.count(),
            prisma_1.prisma.order.count(),
            prisma_1.prisma.donation.count()
        ]);
        return {
            totalUsers,
            totalMerchants,
            totalCustomers,
            totalCharities,
            totalProducts,
            totalOrders,
            totalDonations,
            timestamp: new Date().toISOString()
        };
    }
};
