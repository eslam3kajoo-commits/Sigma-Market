"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deliveriesRouter = exports.payoutsRouter = exports.paymentsRouter = void 0;
const express_1 = require("express");
const financial_controller_1 = require("./financial.controller");
const authenticate_1 = require("../../middleware/authenticate");
const authorize_1 = require("../../middleware/authorize");
const validate_1 = require("../../middleware/validate");
const paymentsRouter = (0, express_1.Router)();
exports.paymentsRouter = paymentsRouter;
const payoutsRouter = (0, express_1.Router)();
exports.payoutsRouter = payoutsRouter;
const deliveriesRouter = (0, express_1.Router)();
exports.deliveriesRouter = deliveriesRouter;
// Payment endpoints
paymentsRouter.post('/mock-checkout', (0, validate_1.validate)(financial_controller_1.mockCheckoutSchema), financial_controller_1.mockCheckout);
// Payout endpoints
payoutsRouter.get('/merchant/:id', authenticate_1.authenticate, financial_controller_1.getMerchantPayouts);
// Delivery endpoints
deliveriesRouter.post('/assign', authenticate_1.authenticate, (0, authorize_1.requireRole)('Admin', 'Merchant'), (0, validate_1.validate)(financial_controller_1.assignDeliverySchema), financial_controller_1.assignDelivery);
