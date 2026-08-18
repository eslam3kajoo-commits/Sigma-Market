"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getInventoryList = exports.addInventoryMovement = exports.inventoryMovementSchema = void 0;
const zod_1 = require("zod");
const prisma_1 = require("../../utils/prisma");
const response_1 = require("../../utils/response");
exports.inventoryMovementSchema = zod_1.z.object({
    body: zod_1.z.object({
        productId: zod_1.z.string().uuid(),
        type: zod_1.z.enum(['ADD', 'DEDUCT', 'ADJUSTMENT']),
        quantity: zod_1.z.number().int().min(1),
        reason: zod_1.z.string().min(3)
    })
});
const addInventoryMovement = async (req, res) => {
    try {
        const createdById = req.user?.userId;
        if (!createdById) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const { productId, type, quantity, reason } = req.body;
        const product = await prisma_1.prisma.product.findUnique({ where: { id: productId } });
        if (!product) {
            return (0, response_1.sendError)(res, 'Product not found.', 404);
        }
        // Upsert Inventory record
        let inventory = await prisma_1.prisma.inventory.findUnique({ where: { productId } });
        if (!inventory) {
            inventory = await prisma_1.prisma.inventory.create({
                data: {
                    productId,
                    merchantId: product.merchantId,
                    quantity: product.stock
                }
            });
        }
        // Create movement
        const movement = await prisma_1.prisma.inventoryMovement.create({
            data: {
                inventoryId: inventory.id,
                type,
                quantity,
                reason,
                createdById
            }
        });
        // Update stock quantity
        let stockDelta = quantity;
        if (type === 'DEDUCT')
            stockDelta = -quantity;
        if (type === 'ADJUSTMENT')
            stockDelta = quantity - inventory.quantity;
        const updatedInventory = await prisma_1.prisma.inventory.update({
            where: { id: inventory.id },
            data: { quantity: { increment: stockDelta } }
        });
        await prisma_1.prisma.product.update({
            where: { id: productId },
            data: { stock: updatedInventory.quantity }
        });
        return (0, response_1.sendSuccess)(res, 'Inventory movement recorded.', { movement, inventory: updatedInventory }, 201);
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to record inventory movement.', 500, error.message);
    }
};
exports.addInventoryMovement = addInventoryMovement;
const getInventoryList = async (req, res) => {
    try {
        const inventories = await prisma_1.prisma.inventory.findMany({
            include: {
                product: { select: { name: true, barcode: true, price: true } },
                movements: { orderBy: { createdAt: 'desc' }, take: 10 }
            }
        });
        return (0, response_1.sendSuccess)(res, 'Inventory list retrieved.', { inventories });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch inventory list.', 500, error.message);
    }
};
exports.getInventoryList = getInventoryList;
