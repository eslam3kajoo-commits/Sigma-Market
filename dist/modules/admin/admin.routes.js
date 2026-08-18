"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_controller_1 = require("./admin.controller");
const users_controller_1 = require("../users/users.controller");
const authenticate_1 = require("../../middleware/authenticate");
const authorize_1 = require("../../middleware/authorize");
const validate_1 = require("../../middleware/validate");
const router = (0, express_1.Router)();
// All routes under /api/admin require authentication AND Admin role
router.use(authenticate_1.authenticate, (0, authorize_1.requireRole)('Admin'));
router.get('/metrics', admin_controller_1.getSystemMetrics);
router.get('/users', admin_controller_1.getAdminUsersList);
router.patch('/users/:id/status', (0, validate_1.validate)(admin_controller_1.updateUserStatusSchema), admin_controller_1.toggleUserStatus);
router.put('/users/:id/role', (0, validate_1.validate)(users_controller_1.changeRoleSchema), users_controller_1.updateUserRole);
// Part 2 Admin Specific Endpoints
router.get('/pending-approvals', admin_controller_1.getPendingApprovals);
router.post('/commissions', (0, validate_1.validate)(admin_controller_1.commissionSchema), admin_controller_1.setOrUpdateCommission);
router.patch('/commissions', (0, validate_1.validate)(admin_controller_1.commissionSchema), admin_controller_1.setOrUpdateCommission);
router.get('/audit-logs', admin_controller_1.getAuditLogs);
exports.default = router;
