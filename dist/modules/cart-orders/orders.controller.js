"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrderById = exports.getOrders = exports.createOrder = exports.createOrderSchema = void 0;
const zod_1 = require("zod");
const prisma_1 = require("../../utils/prisma");
const response_1 = require("../../utils/response");
exports.createOrderSchema = zod_1.z.object({
    body: zod_1.z.object({
        addressId: zod_1.z.string().uuid().optional(),
        items: zod_1.z.array(zod_1.z.object({
            productId: zod_1.z.string().uuid(),
            quantity: zod_1.z.number().int().min(1)
        })).min(1)
    })
});
const createOrder = async (req, res) => {
    try {
        const customerId = req.user?.userId;
        if (!customerId) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const { addressId, items } = req.body;
        let totalAmount = 0;
        const orderItemsData = [];
        for (const item of items) {
            const product = await prisma_1.prisma.product.findUnique({ where: { id: item.productId } });
            if (!product) {
                return (0, response_1.sendError)(res, `Product ${item.productId} not found.`, 404);
            }
            if (product.stock < item.quantity) {
                return (0, response_1.sendError)(res, `Insufficient stock for product ${product.name}.`, 400);
            }
            const itemTotal = product.price * item.quantity;
            totalAmount += itemTotal;
            orderItemsData.push({
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: product.price
            });
        }
        const order = await prisma_1.prisma.order.create({
            data: {
                customerId,
                addressId: addressId || undefined,
                totalAmount,
                status: 'PENDING',
                items: {
                    create: orderItemsData
                }
            },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });
        // Deduct inventory stock
        for (const item of items) {
            await prisma_1.prisma.product.update({
                where: { id: item.productId },
                data: { stock: { decrement: item.quantity } }
            });
        }
        return (0, response_1.sendSuccess)(res, 'Order created successfully.', { order }, 201);
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to create order.', 500, error.message);
    }
};
exports.createOrder = createOrder;
const getOrders = async (req, res) => {
    try {
        const userId = req.user?.userId;
        const userRole = req.user?.roleName;
        const where = {};
        if (userRole !== 'Admin') {
            where.customerId = userId;
        }
        const orders = await prisma_1.prisma.order.findMany({
            where,
            include: {
                items: { include: { product: true } },
                payments: true,
                delivery: true,
                warranties: true
            },
            orderBy: { createdAt: 'desc' }
        });
        return (0, response_1.sendSuccess)(res, 'Orders list retrieved.', { orders });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch orders.', 500, error.message);
    }
};
exports.getOrders = getOrders;
const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await prisma_1.prisma.order.findUnique({
            where: { id },
            include: {
                items: { include: { product: true } },
                payments: true,
                delivery: true,
                warranties: true
            }
        });
        if (!order) {
            return (0, response_1.sendError)(res, 'Order not found.', 404);
        }
        return (0, response_1.sendSuccess)(res, 'Order details retrieved.', { order });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch order details.', 500, error.message);
    }
};
exports.getOrderById = getOrderById;
