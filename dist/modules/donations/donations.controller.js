"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDonations = exports.requestDonation = exports.requestDonationSchema = void 0;
const zod_1 = require("zod");
const prisma_1 = require("../../utils/prisma");
const response_1 = require("../../utils/response");
exports.requestDonationSchema = zod_1.z.object({
    body: zod_1.z.object({
        productId: zod_1.z.string().uuid(),
        quantity: zod_1.z.number().int().min(1)
    })
});
const requestDonation = async (req, res) => {
    try {
        const charityId = req.user?.userId;
        if (!charityId) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const { productId, quantity } = req.body;
        const product = await prisma_1.prisma.product.findUnique({ where: { id: productId } });
        if (!product) {
            return (0, response_1.sendError)(res, 'Product not found.', 404);
        }
        const donation = await prisma_1.prisma.donation.create({
            data: {
                charityId,
                productId,
                quantity,
                status: 'REQUESTED'
            },
            include: {
                product: { select: { name: true, barcode: true } }
            }
        });
        return (0, response_1.sendSuccess)(res, 'Donation requested successfully.', { donation }, 201);
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to request donation.', 500, error.message);
    }
};
exports.requestDonation = requestDonation;
const getDonations = async (req, res) => {
    try {
        const userId = req.user?.userId;
        const userRole = req.user?.roleName;
        const where = {};
        if (userRole === 'Charity') {
            where.charityId = userId;
        }
        const donations = await prisma_1.prisma.donation.findMany({
            where,
            include: {
                product: { select: { name: true, barcode: true, price: true } },
                charity: { select: { fullName: true, email: true } }
            },
            orderBy: { requestedAt: 'desc' }
        });
        return (0, response_1.sendSuccess)(res, 'Donations list retrieved.', { donations });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch donations list.', 500, error.message);
    }
};
exports.getDonations = getDonations;
