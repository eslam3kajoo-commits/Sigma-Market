"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUser = exports.logoutUser = exports.loginUser = exports.registerUser = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
const prisma_1 = require("../../utils/prisma");
const password_1 = require("../../utils/password");
const jwt_1 = require("../../utils/jwt");
const response_1 = require("../../utils/response");
exports.registerSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email('Valid email address is required'),
        password: zod_1.z.string().min(8, 'Password must be at least 8 characters long'),
        fullName: zod_1.z.string().min(2, 'Full name must be at least 2 characters long'),
        roleName: zod_1.z.enum(['Customer', 'Merchant', 'Charity', 'Admin']).optional().default('Customer'),
        phoneNumber: zod_1.z.string().optional()
    })
});
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email('Valid email address is required'),
        password: zod_1.z.string().min(1, 'Password is required')
    })
});
const registerUser = async (req, res) => {
    try {
        const { email, password, fullName, roleName, phoneNumber } = req.body;
        // Check if user already exists
        const existingUser = await prisma_1.prisma.user.findUnique({
            where: { email: email.toLowerCase().trim() }
        });
        if (existingUser) {
            return (0, response_1.sendError)(res, 'User with this email already exists.', 409);
        }
        // Resolve target role
        const role = await prisma_1.prisma.role.findUnique({
            where: { name: roleName }
        });
        if (!role) {
            return (0, response_1.sendError)(res, `Specified role '${roleName}' does not exist.`, 400);
        }
        // Hash password securely
        const passwordHash = await (0, password_1.hashPassword)(password);
        // Create user
        const newUser = await prisma_1.prisma.user.create({
            data: {
                email: email.toLowerCase().trim(),
                passwordHash,
                fullName: fullName.trim(),
                phoneNumber: phoneNumber || null,
                roleId: role.id,
                status: 'ACTIVE'
            },
            include: {
                role: true
            }
        });
        // Generate JWT token
        const token = (0, jwt_1.generateToken)({
            userId: newUser.id,
            email: newUser.email,
            roleName: newUser.role.name,
            roleId: newUser.role.id
        });
        // Set HTTP-only cookie for secure browser clients
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
        return (0, response_1.sendSuccess)(res, 'User account registered successfully.', {
            token,
            user: {
                id: newUser.id,
                email: newUser.email,
                fullName: newUser.fullName,
                role: newUser.role.name,
                status: newUser.status,
                createdAt: newUser.createdAt
            }
        }, 201);
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'An error occurred during registration.', 500, error.message);
    }
};
exports.registerUser = registerUser;
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await prisma_1.prisma.user.findUnique({
            where: { email: email.toLowerCase().trim() },
            include: { role: true }
        });
        if (!user) {
            return (0, response_1.sendError)(res, 'Invalid credentials. Please check email and password.', 401);
        }
        if (user.status !== 'ACTIVE') {
            return (0, response_1.sendError)(res, 'Account is inactive or suspended. Please contact support.', 403);
        }
        const isPasswordValid = await (0, password_1.comparePassword)(password, user.passwordHash);
        if (!isPasswordValid) {
            return (0, response_1.sendError)(res, 'Invalid credentials. Please check email and password.', 401);
        }
        const token = (0, jwt_1.generateToken)({
            userId: user.id,
            email: user.email,
            roleName: user.role.name,
            roleId: user.role.id
        });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        return (0, response_1.sendSuccess)(res, 'Login successful.', {
            token,
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                role: user.role.name,
                status: user.status
            }
        });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'An error occurred during login.', 500, error.message);
    }
};
exports.loginUser = loginUser;
const logoutUser = async (req, res) => {
    res.clearCookie('token');
    return (0, response_1.sendSuccess)(res, 'Logout successful.');
};
exports.logoutUser = logoutUser;
const getCurrentUser = async (req, res) => {
    try {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Not authenticated', 401);
        }
        const user = await prisma_1.prisma.user.findUnique({
            where: { id: req.user.userId },
            include: {
                role: true,
                addresses: true
            }
        });
        if (!user) {
            return (0, response_1.sendError)(res, 'User not found.', 404);
        }
        return (0, response_1.sendSuccess)(res, 'Current user profile fetched successfully.', {
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                phoneNumber: user.phoneNumber,
                role: user.role.name,
                roleDescription: user.role.description,
                permissions: JSON.parse(user.role.permissions || '[]'),
                status: user.status,
                addresses: user.addresses,
                createdAt: user.createdAt
            }
        });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch user profile.', 500, error.message);
    }
};
exports.getCurrentUser = getCurrentUser;
