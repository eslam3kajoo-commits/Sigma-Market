export declare const auditLogger: {
    log(action: string, performedBy: string, details: Record<string, any>, ipAddress?: string): Promise<void>;
};
