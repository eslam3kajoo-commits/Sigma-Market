"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getProductById = exports.getProductByBarcode = exports.getAllProducts = exports.updateProductSchema = exports.createProductSchema = void 0;
const zod_1 = require("zod");
const prisma_1 = require("../../utils/prisma");
const response_1 = require("../../utils/response");
exports.createProductSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, 'Product name is required'),
        description: zod_1.z.string().min(5, 'Description must be at least 5 characters'),
        price: zod_1.z.number().positive('Price must be greater than 0'),
        barcode: zod_1.z.string().min(3, 'Barcode is required'),
        stock: zod_1.z.number().int().nonnegative().default(0),
        categoryId: zod_1.z.string().optional(),
        expiryDate: zod_1.z.string().optional(), // ISO date string
        alertDaysBefore: zod_1.z.number().int().optional().default(30)
    })
});
exports.updateProductSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2).optional(),
        description: zod_1.z.string().min(5).optional(),
        price: zod_1.z.number().positive().optional(),
        stock: zod_1.z.number().int().nonnegative().optional(),
        status: zod_1.z.enum(['AVAILABLE', 'OUT_OF_STOCK', 'DISCONTINUED']).optional(),
        categoryId: zod_1.z.string().optional(),
        expiryDate: zod_1.z.string().optional()
    })
});
const getAllProducts = async (req, res) => {
    try {
        const { categoryId, search, barcode } = req.query;
        const whereClause = {};
        if (categoryId) {
            whereClause.categoryId = String(categoryId);
        }
        if (barcode) {
            whereClause.barcode = String(barcode);
        }
        if (search) {
            whereClause.OR = [
                { name: { contains: String(search) } },
                { description: { contains: String(search) } },
                { barcode: { contains: String(search) } }
            ];
        }
        const products = await prisma_1.prisma.product.findMany({
            where: whereClause,
            include: {
                category: true,
                merchant: {
                    select: { id: true, fullName: true, email: true }
                },
                inventory: true,
                expiryInfo: true,
                pricingDiscounts: {
                    where: { isActive: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        return (0, response_1.sendSuccess)(res, 'Products fetched successfully.', { products });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch products.', 500, error.message);
    }
};
exports.getAllProducts = getAllProducts;
const getProductByBarcode = async (req, res) => {
    try {
        const { barcode } = req.params;
        const product = await prisma_1.prisma.product.findUnique({
            where: { barcode },
            include: {
                category: true,
                merchant: { select: { id: true, fullName: true, email: true } },
                inventory: true,
                expiryInfo: true,
                pricingDiscounts: { where: { isActive: true } }
            }
        });
        if (!product) {
            return (0, response_1.sendError)(res, `No product registered with barcode '${barcode}'.`, 404);
        }
        return (0, response_1.sendSuccess)(res, 'Product warranty & details retrieved.', { product });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to lookup product by barcode.', 500, error.message);
    }
};
exports.getProductByBarcode = getProductByBarcode;
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await prisma_1.prisma.product.findUnique({
            where: { id },
            include: {
                category: true,
                merchant: { select: { id: true, fullName: true, email: true } },
                inventory: true,
                expiryInfo: true,
                pricingDiscounts: { where: { isActive: true } }
            }
        });
        if (!product) {
            return (0, response_1.sendError)(res, 'Product not found.', 404);
        }
        return (0, response_1.sendSuccess)(res, 'Product details retrieved.', { product });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch product details.', 500, error.message);
    }
};
exports.getProductById = getProductById;
const createProduct = async (req, res) => {
    try {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const { name, description, price, barcode, stock, categoryId, expiryDate, alertDaysBefore } = req.body;
        const merchantId = req.user.userId;
        // Check barcode uniqueness
        const existingProduct = await prisma_1.prisma.product.findUnique({
            where: { barcode }
        });
        if (existingProduct) {
            return (0, response_1.sendError)(res, `Product with barcode '${barcode}' already exists.`, 409);
        }
        // Create product with relational Inventory and ExpiryInfo in single transaction
        const parsedExpiryDate = expiryDate ? new Date(expiryDate) : undefined;
        const newProduct = await prisma_1.prisma.product.create({
            data: {
                merchantId,
                categoryId: categoryId || null,
                name,
                description,
                price,
                barcode,
                stock,
                status: stock > 0 ? 'AVAILABLE' : 'OUT_OF_STOCK',
                expiryDate: parsedExpiryDate,
                inventory: {
                    create: {
                        merchantId,
                        quantity: stock,
                        minStockLevel: 5
                    }
                },
                ...(parsedExpiryDate ? {
                    expiryInfo: {
                        create: {
                            expiryDate: parsedExpiryDate,
                            alertDaysBefore: alertDaysBefore || 30,
                            isExpired: parsedExpiryDate < new Date()
                        }
                    }
                } : {})
            },
            include: {
                inventory: true,
                expiryInfo: true,
                category: true
            }
        });
        return (0, response_1.sendSuccess)(res, 'Product created successfully with inventory tracking.', { product: newProduct }, 201);
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to create product.', 500, error.message);
    }
};
exports.createProduct = createProduct;
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, stock, status, categoryId, expiryDate } = req.body;
        const existingProduct = await prisma_1.prisma.product.findUnique({ where: { id } });
        if (!existingProduct) {
            return (0, response_1.sendError)(res, 'Product not found.', 404);
        }
        // Cross-tenant merchant security check: Merchant can only update their own products
        if (req.user?.roleName === 'Merchant' && existingProduct.merchantId !== req.user.userId) {
            return (0, response_1.sendError)(res, 'Forbidden. You can only edit your own store products.', 403);
        }
        const parsedExpiryDate = expiryDate ? new Date(expiryDate) : undefined;
        const updatedProduct = await prisma_1.prisma.product.update({
            where: { id },
            data: {
                ...(name ? { name } : {}),
                ...(description ? { description } : {}),
                ...(price ? { price } : {}),
                ...(stock !== undefined ? { stock } : {}),
                ...(status ? { status } : {}),
                ...(categoryId !== undefined ? { categoryId } : {}),
                ...(parsedExpiryDate ? { expiryDate: parsedExpiryDate } : {})
            },
            include: {
                inventory: true,
                expiryInfo: true,
                category: true
            }
        });
        // Update inventory record if stock altered
        if (stock !== undefined && updatedProduct.inventory) {
            await prisma_1.prisma.inventory.update({
                where: { id: updatedProduct.inventory.id },
                data: { quantity: stock }
            });
        }
        return (0, response_1.sendSuccess)(res, 'Product updated successfully.', { product: updatedProduct });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to update product.', 500, error.message);
    }
};
exports.updateProduct = updateProduct;
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const existingProduct = await prisma_1.prisma.product.findUnique({ where: { id } });
        if (!existingProduct) {
            return (0, response_1.sendError)(res, 'Product not found.', 404);
        }
        if (req.user?.roleName === 'Merchant' && existingProduct.merchantId !== req.user.userId) {
            return (0, response_1.sendError)(res, 'Forbidden. You can only delete your own store products.', 403);
        }
        await prisma_1.prisma.product.delete({ where: { id } });
        return (0, response_1.sendSuccess)(res, 'Product deleted successfully.');
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to delete product.', 500, error.message);
    }
};
exports.deleteProduct = deleteProduct;
