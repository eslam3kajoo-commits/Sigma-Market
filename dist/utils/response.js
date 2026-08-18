"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendError = exports.sendSuccess = void 0;
const sendSuccess = (res, message, data, statusCode = 200) => {
    const payload = {
        success: true,
        message,
        data
    };
    return res.status(statusCode).json(payload);
};
exports.sendSuccess = sendSuccess;
const sendError = (res, message, statusCode = 400, errorDetails) => {
    const payload = {
        success: false,
        message,
        ...(errorDetails ? { error: errorDetails } : {})
    };
    return res.status(statusCode).json(payload);
};
exports.sendError = sendError;
