"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const users_controller_1 = require("./users.controller");
const address_controller_1 = require("./address.controller");
const authenticate_1 = require("../../middleware/authenticate");
const authorize_1 = require("../../middleware/authorize");
const validate_1 = require("../../middleware/validate");
const router = (0, express_1.Router)();
// Address Management Routes (Authenticated)
router.get('/addresses', authenticate_1.authenticate, address_controller_1.getUserAddresses);
router.post('/addresses', authenticate_1.authenticate, (0, validate_1.validate)(address_controller_1.createAddressSchema), address_controller_1.addAddress);
router.put('/addresses/:id', authenticate_1.authenticate, (0, validate_1.validate)(address_controller_1.updateAddressSchema), address_controller_1.updateAddress);
router.delete('/addresses/:id', authenticate_1.authenticate, address_controller_1.deleteAddress);
router.patch('/addresses/:id/default', authenticate_1.authenticate, address_controller_1.setDefaultAddress);
// Admin-only listing of all users
router.get('/', authenticate_1.authenticate, (0, authorize_1.requireRole)('Admin'), users_controller_1.getAllUsers);
// User profile retrieval & update (Ownership protected or Admin)
router.get('/:id', authenticate_1.authenticate, (0, authorize_1.requireOwnership)('id'), users_controller_1.getUserById);
router.put('/:id', authenticate_1.authenticate, (0, authorize_1.requireOwnership)('id'), (0, validate_1.validate)(users_controller_1.updateUserSchema), users_controller_1.updateUserProfile);
// Admin-only critical action: Changing user role
router.put('/:id/role', authenticate_1.authenticate, (0, authorize_1.requireRole)('Admin'), (0, validate_1.validate)(users_controller_1.changeRoleSchema), users_controller_1.updateUserRole);
exports.default = router;
