"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const warranty_controller_1 = require("./warranty.controller");
const authenticate_1 = require("../../middleware/authenticate");
const authorize_1 = require("../../middleware/authorize");
const validate_1 = require("../../middleware/validate");
const router = (0, express_1.Router)();
// Public barcode lookup endpoint
router.get('/lookup/:barcode', warranty_controller_1.lookupWarranty);
// Protected warranty endpoints
router.post('/generate', authenticate_1.authenticate, (0, validate_1.validate)(warranty_controller_1.generateWarrantySchema), warranty_controller_1.generateWarranty);
router.post('/claims', authenticate_1.authenticate, (0, validate_1.validate)(warranty_controller_1.createClaimSchema), warranty_controller_1.createWarrantyClaim);
router.patch('/claims/:id', authenticate_1.authenticate, (0, authorize_1.requireRole)('Admin', 'Merchant'), (0, validate_1.validate)(warranty_controller_1.updateClaimStatusSchema), warranty_controller_1.updateWarrantyClaimStatus);
exports.default = router;
