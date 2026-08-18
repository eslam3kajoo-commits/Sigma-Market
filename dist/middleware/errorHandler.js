"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const response_1 = require("../utils/response");
const errorHandler = (err, req, res, next) => {
    console.error('[Unhandled Server Error]:', err);
    const status = err.status || err.statusCode || 500;
    const message = process.env.NODE_ENV === 'production' && status === 500
        ? 'Internal server error occurred.'
        : (err.message || 'An unexpected error occurred.');
    return (0, response_1.sendError)(res, message, status);
};
exports.errorHandler = errorHandler;
