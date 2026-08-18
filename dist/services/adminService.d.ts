export declare const adminService: {
    getSystemMetrics(): Promise<{
        totalUsers: number;
        totalMerchants: number;
        totalCustomers: number;
        totalCharities: number;
        totalProducts: number;
        totalOrders: number;
        totalDonations: number;
        timestamp: string;
    }>;
};
