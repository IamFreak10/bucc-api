export declare const authService: {
    loginUser: (email: string, password: string) => Promise<{
        token: string;
        user: any;
    } | null>;
    findOrCreateGoogleUser: (data: any) => Promise<{
        user: any;
    }>;
};
//# sourceMappingURL=auth.service.d.ts.map