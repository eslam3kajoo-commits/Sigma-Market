"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateWarrantyClaimStatus = exports.createWarrantyClaim = exports.lookupWarranty = exports.generateWarranty = exports.updateClaimStatusSchema = exports.createClaimSchema = exports.generateWarrantySchema = void 0;
const zod_1 = require("zod");
const prisma_1 = require("../../utils/prisma");
const response_1 = require("../../utils/response");
const auditLogger_1 = require("../../utils/auditLogger");
exports.generateWarrantySchema = zod_1.z.object({
    body: zod_1.z.object({
        productId: zod_1.z.string().uuid(),
        orderId: zod_1.z.string().uuid(),
        durationMonths: zod_1.z.number().int().min(1).default(12)
    })
});
exports.createClaimSchema = zod_1.z.object({
    body: zod_1.z.object({
        warrantyId: zod_1.z.string().uuid(),
        issueDescription: zod_1.z.string().min(5),
        claimType: zod_1.z.enum(['REPAIR', 'REPLACEMENT']).default('REPAIR')
    })
});
exports.updateClaimStatusSchema = zod_1.z.object({
    body: zod_1.z.object({
        claimStatus: zod_1.z.enum(['PENDING', 'APPROVED', 'REJECTED', 'COMPLETED'])
    })
});
const generateWarranty = async (req, res) => {
    try {
        const { productId, orderId, durationMonths } = req.body;
        const product = await prisma_1.prisma.product.findUnique({ where: { id: productId } });
        if (!product) {
            return (0, response_1.sendError)(res, 'Product not found.', 404);
        }
        const order = await prisma_1.prisma.order.findUnique({ where: { id: orderId } });
        if (!order) {
            return (0, response_1.sendError)(res, 'Order not found.', 404);
        }
        const serialNumber = `WAR-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
        const qrCode = `QR-SWP-${serialNumber}`;
        const startDate = new Date();
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + (durationMonths || 12));
        const warranty = await prisma_1.prisma.warranty.create({
            data: {
                serialNumber,
                qrCode,
                productId,
                orderId,
                startDate,
                endDate,
                status: 'ACTIVE'
            },
            include: {
                product: { select: { name: true, barcode: true } },
                order: { select: { id: true, totalAmount: true } }
            }
        });
        return (0, response_1.sendSuccess)(res, 'Digital warranty card generated successfully.', { warranty }, 201);
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to generate warranty.', 500, error.message);
    }
};
exports.generateWarranty = generateWarranty;
const lookupWarranty = async (req, res) => {
    try {
        const { barcode } = req.params;
        // Search by warranty serialNumber or product barcode
        const warranty = await prisma_1.prisma.warranty.findFirst({
            where: {
                OR: [
                    { serialNumber: barcode },
                    { product: { barcode: barcode } }
                ]
            },
            include: {
                product: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        barcode: true,
                        price: true,
                        merchant: { select: { id: true, fullName: true, email: true } }
                    }
                },
                order: {
                    select: {
                        id: true,
                        createdAt: true,
                        totalAmount: true,
                        status: true
                    }
                },
                claims: true
            },
            orderBy: { endDate: 'desc' }
        });
        if (!warranty) {
            return (0, response_1.sendError)(res, `No active warranty record found for serial/barcode '${barcode}'.`, 404);
        }
        // Auto-check if expired
        const isExpired = new Date() > new Date(warranty.endDate);
        const computedStatus = isExpired ? 'EXPIRED' : warranty.status;
        return (0, response_1.sendSuccess)(res, 'Warranty information retrieved.', {
            warranty: {
                ...warranty,
                status: computedStatus,
                isExpired
            }
        });
    }
    catch (error) {
        console.error('Lookup Warranty Catch Error:', error);
        return (0, response_1.sendError)(res, 'Failed to lookup warranty.', 500, error.message);
    }
};
exports.lookupWarranty = lookupWarranty;
const createWarrantyClaim = async (req, res) => {
    try {
        const customerId = req.user?.userId;
        if (!customerId) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const { warrantyId, issueDescription, claimType } = req.body;
        const warranty = await prisma_1.prisma.warranty.findUnique({ where: { id: warrantyId } });
        if (!warranty) {
            return (0, response_1.sendError)(res, 'Warranty record not found.', 404);
        }
        if (new Date() > new Date(warranty.endDate)) {
            return (0, response_1.sendError)(res, 'Warranty has expired. Claim cannot be submitted.', 400);
        }
        const claim = await prisma_1.prisma.warrantyClaim.create({
            data: {
                warrantyId,
                customerId,
                issueDescription,
                claimType: claimType || 'REPAIR',
                claimStatus: 'PENDING'
            },
            include: {
                warranty: {
                    include: { product: true }
                }
            }
        });
        await auditLogger_1.auditLogger.log('SUBMIT_WARRANTY_CLAIM', customerId, {
            claimId: claim.id,
            warrantyId,
            claimType
        }, req.ip);
        return (0, response_1.sendSuccess)(res, 'Warranty claim submitted successfully.', { claim }, 201);
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to submit warranty claim.', 500, error.message);
    }
};
exports.createWarrantyClaim = createWarrantyClaim;
const updateWarrantyClaimStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { claimStatus } = req.body;
        const existingClaim = await prisma_1.prisma.warrantyClaim.findUnique({ where: { id } });
        if (!existingClaim) {
            return (0, response_1.sendError)(res, 'Warranty claim not found.', 404);
        }
        const updatedClaim = await prisma_1.prisma.warrantyClaim.update({
            where: { id },
            data: { claimStatus }
        });
        // If claim completed or approved, update warranty status if needed
        if (claimStatus === 'COMPLETED' || claimStatus === 'APPROVED') {
            await prisma_1.prisma.warranty.update({
                where: { id: existingClaim.warrantyId },
                data: { status: 'CLAIMED' }
            });
        }
        await auditLogger_1.auditLogger.log('UPDATE_CLAIM_STATUS', req.user?.userId || 'SYSTEM', {
            claimId: id,
            newStatus: claimStatus
        }, req.ip);
        return (0, response_1.sendSuccess)(res, `Warranty claim status updated to ${claimStatus}.`, { claim: updatedClaim });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to update warranty claim status.', 500, error.message);
    }
};
exports.updateWarrantyClaimStatus = updateWarrantyClaimStatus;
