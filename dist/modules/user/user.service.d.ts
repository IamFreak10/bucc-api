import IUserPayload from './IUserPayload';
export declare const userService: {
    createUser: (payload: IUserPayload) => Promise<{
        id: import("bson").ObjectId;
        name: string;
        email: string;
        role: "user" | "admin";
        gender: "male" | "female" | undefined;
        age: number | undefined;
        phone: string | undefined;
        photo_url: string | undefined;
        created_at: Date;
    }>;
    updateProfile: (email: string, payload: any) => Promise<{
        id: import("bson").ObjectId;
    } | null>;
    getMyProfileByEmail: (email: string) => Promise<{
        id: import("bson").ObjectId;
    } | null>;
};
//# sourceMappingURL=user.service.d.ts.map