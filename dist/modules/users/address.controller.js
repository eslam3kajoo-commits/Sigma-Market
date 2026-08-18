"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setDefaultAddress = exports.deleteAddress = exports.updateAddress = exports.addAddress = exports.getUserAddresses = exports.updateAddressSchema = exports.createAddressSchema = void 0;
const zod_1 = require("zod");
const addressService_1 = require("../../services/addressService");
const response_1 = require("../../utils/response");
exports.createAddressSchema = zod_1.z.object({
    body: zod_1.z.object({
        street: zod_1.z.string().min(3, 'Street address is required'),
        city: zod_1.z.string().min(2, 'City is required'),
        state: zod_1.z.string().min(2, 'State is required'),
        postalCode: zod_1.z.string().min(3, 'Postal code is required'),
        country: zod_1.z.string().optional().default('Saudi Arabia'),
        isDefault: zod_1.z.boolean().optional().default(false)
    })
});
exports.updateAddressSchema = zod_1.z.object({
    body: zod_1.z.object({
        street: zod_1.z.string().min(3).optional(),
        city: zod_1.z.string().min(2).optional(),
        state: zod_1.z.string().min(2).optional(),
        postalCode: zod_1.z.string().min(3).optional(),
        country: zod_1.z.string().optional(),
        isDefault: zod_1.z.boolean().optional()
    })
});
const getUserAddresses = async (req, res) => {
    try {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const addresses = await addressService_1.addressService.getUserAddresses(req.user.userId);
        return (0, response_1.sendSuccess)(res, 'Addresses fetched successfully.', { addresses });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to fetch addresses.', 500, error.message);
    }
};
exports.getUserAddresses = getUserAddresses;
const addAddress = async (req, res) => {
    try {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const address = await addressService_1.addressService.createAddress({
            userId: req.user.userId,
            ...req.body
        });
        return (0, response_1.sendSuccess)(res, 'Address added successfully.', { address }, 201);
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to add address.', 500, error.message);
    }
};
exports.addAddress = addAddress;
const updateAddress = async (req, res) => {
    try {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const { id } = req.params;
        const existing = await addressService_1.addressService.getAddressById(id);
        if (!existing) {
            return (0, response_1.sendError)(res, 'Address not found.', 404);
        }
        // Ownership check: User can only modify their own addresses (unless Admin)
        if (req.user.roleName !== 'Admin' && existing.userId !== req.user.userId) {
            return (0, response_1.sendError)(res, 'Access forbidden. You can only edit your own addresses.', 403);
        }
        const updated = await addressService_1.addressService.updateAddress(id, req.user.userId, req.body);
        return (0, response_1.sendSuccess)(res, 'Address updated successfully.', { address: updated });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to update address.', 500, error.message);
    }
};
exports.updateAddress = updateAddress;
const deleteAddress = async (req, res) => {
    try {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const { id } = req.params;
        const existing = await addressService_1.addressService.getAddressById(id);
        if (!existing) {
            return (0, response_1.sendError)(res, 'Address not found.', 404);
        }
        if (req.user.roleName !== 'Admin' && existing.userId !== req.user.userId) {
            return (0, response_1.sendError)(res, 'Access forbidden. You can only delete your own addresses.', 403);
        }
        await addressService_1.addressService.deleteAddress(id);
        return (0, response_1.sendSuccess)(res, 'Address deleted successfully.');
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to delete address.', 500, error.message);
    }
};
exports.deleteAddress = deleteAddress;
const setDefaultAddress = async (req, res) => {
    try {
        if (!req.user) {
            return (0, response_1.sendError)(res, 'Authentication required.', 401);
        }
        const { id } = req.params;
        const existing = await addressService_1.addressService.getAddressById(id);
        if (!existing) {
            return (0, response_1.sendError)(res, 'Address not found.', 404);
        }
        if (req.user.roleName !== 'Admin' && existing.userId !== req.user.userId) {
            return (0, response_1.sendError)(res, 'Access forbidden. You can only modify your own addresses.', 403);
        }
        const updated = await addressService_1.addressService.setDefaultAddress(id, req.user.userId);
        return (0, response_1.sendSuccess)(res, 'Default address updated successfully.', { address: updated });
    }
    catch (error) {
        return (0, response_1.sendError)(res, 'Failed to set default address.', 500, error.message);
    }
};
exports.setDefaultAddress = setDefaultAddress;
