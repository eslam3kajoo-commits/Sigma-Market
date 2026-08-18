"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authenticate_1 = require("../../middleware/authenticate");
const response_1 = require("../../utils/response");
const router = (0, express_1.Router)();
router.get('/', authenticate_1.authenticate, (req, res) => {
    return (0, response_1.sendSuccess)(res, 'Prediction AI API structure ready.', { predictions: [] });
});
exports.default = router;
