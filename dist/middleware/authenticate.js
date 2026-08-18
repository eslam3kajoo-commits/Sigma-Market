"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jwt_1 = require("../utils/jwt");
const response_1 = require("../utils/response");
const authenticate = (req, res, next) => {
    try {
        let token;
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.substring(7);
        }
        else if (req.cookies && req.cookies.token) {
            token = req.cookies.token;
        }
        if (!token) {
            return (0, response_1.sendError)(res, 'Authentication required. Please log in.', 401);
        }
        const decodedPayload = (0, jwt_1.verifyToken)(token);
        req.user = decodedPayload;
        return next();
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Invalid or expired session token.', 401);
    }
};
exports.authenticate = authenticate;
