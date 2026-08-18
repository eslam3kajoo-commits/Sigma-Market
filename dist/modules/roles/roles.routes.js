"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const roles_controller_1 = require("./roles.controller");
const authenticate_1 = require("../../middleware/authenticate");
const authorize_1 = require("../../middleware/authorize");
const router = (0, express_1.Router)();
// Only Admin can list roles and view permissions definition
router.get('/', authenticate_1.authenticate, (0, authorize_1.requireRole)('Admin'), roles_controller_1.getAllRoles);
exports.default = router;
