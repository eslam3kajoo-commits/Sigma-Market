export interface UserJwtPayload {
    userId: string;
    email: string;
    roleName: string;
    roleId: string;
}
export declare const generateToken: (payload: UserJwtPayload) => string;
export declare const verifyToken: (token: string) => UserJwtPayload;
