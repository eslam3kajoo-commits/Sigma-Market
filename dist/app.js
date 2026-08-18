"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const path_1 = __importDefault(require("path"));
const config_1 = require("./config");
const errorHandler_1 = require("./middleware/errorHandler");
const response_1 = require("./utils/response");
const rateLimiter_1 = require("./utils/rateLimiter");
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const users_routes_1 = __importDefault(require("./modules/users/users.routes"));
const roles_routes_1 = __importDefault(require("./modules/roles/roles.routes"));
const products_routes_1 = __importDefault(require("./modules/products/products.routes"));
const admin_routes_1 = __importDefault(require("./modules/admin/admin.routes"));
const orders_routes_1 = __importDefault(require("./modules/cart-orders/orders.routes"));
const inventory_routes_1 = __importDefault(require("./modules/products-inventory/inventory.routes"));
const expiry_routes_1 = __importDefault(require("./modules/expiry-management/expiry.routes"));
const pricing_routes_1 = __importDefault(require("./modules/dynamic-pricing/pricing.routes"));
const predictions_routes_1 = __importDefault(require("./modules/prediction-ai/predictions.routes"));
const donations_routes_1 = __importDefault(require("./modules/donations/donations.routes"));
const notifications_routes_1 = __importDefault(require("./modules/notifications-analytics/notifications.routes"));
const warranty_routes_1 = __importDefault(require("./modules/warranties/warranty.routes"));
const financial_routes_1 = require("./modules/payments/financial.routes");
const app = (0, express_1.default)();
// Security Header Middleware
app.use((0, helmet_1.default)({
    contentSecurityPolicy: false
}));
// Dynamic CORS Configuration for local dev servers & production
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        // Allow any origin in development or when CORS_ORIGIN is '*'
        if (!origin || config_1.config.corsOrigin === '*' || config_1.config.nodeEnv !== 'production') {
            return callback(null, true);
        }
        const allowedOrigins = [config_1.config.corsOrigin, 'http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5500', 'http://127.0.0.1:5500'];
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(null, true);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept']
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
// Host static public web application
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
// Rate Limiter for Authentication endpoints
app.use('/api/auth/login', (0, rateLimiter_1.rateLimiter)(15 * 60 * 1000, 20));
app.use('/api/auth/register', (0, rateLimiter_1.rateLimiter)(15 * 60 * 1000, 20));
// System Health Endpoint
app.get('/api/health', (req, res) => {
    return (0, response_1.sendSuccess)(res, 'Smart Warranty Platform Core Engine is operational.', {
        environment: config_1.config.nodeEnv,
        timestamp: new Date().toISOString()
    });
});
// Modular Feature API Routers
app.use('/api/auth', auth_routes_1.default);
app.use('/api/users', users_routes_1.default);
app.use('/api/roles', roles_routes_1.default);
app.use('/api/products', products_routes_1.default);
app.use('/api/admin', admin_routes_1.default);
app.use('/api/warranties', warranty_routes_1.default);
app.use('/api/payments', financial_routes_1.paymentsRouter);
app.use('/api/payouts', financial_routes_1.payoutsRouter);
app.use('/api/deliveries', financial_routes_1.deliveriesRouter);
// Modular Team Endpoint Placeholders
app.use('/api/orders', orders_routes_1.default);
app.use('/api/inventory', inventory_routes_1.default);
app.use('/api/expiry', expiry_routes_1.default);
app.use('/api/pricing', pricing_routes_1.default);
app.use('/api/predictions', predictions_routes_1.default);
app.use('/api/donations', donations_routes_1.default);
app.use('/api/notifications', notifications_routes_1.default);
// Fallback routing for SPA frontend
app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) {
        return res.status(404).json({ success: false, message: 'API Endpoint not found' });
    }
    if (req.path.startsWith('/admin')) {
        return res.sendFile(path_1.default.join(__dirname, '../public/admin.html'));
    }
    return res.sendFile(path_1.default.join(__dirname, '../public/index.html'));
});
// Centralized Error Middleware
app.use(errorHandler_1.errorHandler);
exports.default = app;
