"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditLogger = void 0;
const prisma_1 = require("./prisma");
exports.auditLogger = {
    async log(action, performedBy, details, ipAddress) {
        const sanitizedDetails = { ...details };
        delete sanitizedDetails.password;
        delete sanitizedDetails.token;
        delete sanitizedDetails.secret;
        const logPayload = {
            timestamp: new Date().toISOString(),
            action,
            performedBy,
            details: sanitizedDetails
        };
        console.log(`[AUDIT_LOG] ${JSON.stringify(logPayload)}`);
        try {
            await prisma_1.prisma.auditLog.create({
                data: {
                    userId: (performedBy && performedBy !== 'SYSTEM') ? performedBy : undefined,
                    action,
                    ipAddress: ipAddress || '127.0.0.1',
                    details: JSON.stringify(sanitizedDetails)
                }
            });
        }
        catch (err) {
            // Silent error handler for background audit log persistence
        }
    }
};
