"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const products_controller_1 = require("./products.controller");
const authenticate_1 = require("../../middleware/authenticate");
const authorize_1 = require("../../middleware/authorize");
const validate_1 = require("../../middleware/validate");
const router = (0, express_1.Router)();
// Public / Authenticated catalog search and lookup
router.get('/', products_controller_1.getAllProducts);
router.get('/barcode/:barcode', products_controller_1.getProductByBarcode);
router.get('/:id', products_controller_1.getProductById);
// Protected routes for Merchant and Admin
router.post('/', authenticate_1.authenticate, (0, authorize_1.requireRole)('Merchant', 'Admin'), (0, validate_1.validate)(products_controller_1.createProductSchema), products_controller_1.createProduct);
router.put('/:id', authenticate_1.authenticate, (0, authorize_1.requireRole)('Merchant', 'Admin'), (0, validate_1.validate)(products_controller_1.updateProductSchema), products_controller_1.updateProduct);
router.delete('/:id', authenticate_1.authenticate, (0, authorize_1.requireRole)('Merchant', 'Admin'), products_controller_1.deleteProduct);
exports.default = router;
