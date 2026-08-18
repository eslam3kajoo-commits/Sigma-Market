export declare const userService: {
    getUserById(id: string): Promise<{
        status: string;
        email: string;
        fullName: string;
        phoneNumber: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        role: {
            id: string;
            name: string;
            description: string | null;
        };
        addresses: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            street: string;
            city: string;
            state: string;
            postalCode: string;
            country: string;
            isDefault: boolean;
        }[];
    } | null>;
    updateUserProfile(id: string, data: {
        fullName?: string;
        phoneNumber?: string;
    }): Promise<{
        status: string;
        email: string;
        fullName: string;
        phoneNumber: string | null;
        id: string;
        updatedAt: Date;
    }>;
    updateUserStatus(id: string, status: string): Promise<{
        status: string;
        email: string;
        fullName: string;
        id: string;
    }>;
};
