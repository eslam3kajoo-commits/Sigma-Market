"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const zod_1 = require("zod");
const response_1 = require("../utils/response");
const validate = (schema) => {
    return async (req, res, next) => {
        try {
            await schema.parseAsync({
                body: req.body,
                query: req.query,
                params: req.params
            });
            return next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const formattedErrors = error.errors.map((e) => ({
                    field: e.path.join('.').replace(/^(body|query|params)\./, ''),
                    message: e.message
                }));
                return (0, response_1.sendError)(res, 'Validation failed for request parameters.', 422, formattedErrors);
            }
            return (0, response_1.sendError)(res, 'Invalid request input formatting.', 400);
        }
    };
};
exports.validate = validate;
