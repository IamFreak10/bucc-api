export declare const blogService: {
    postBlog: (payload: any) => Promise<any>;
    getBlogs: (category?: string, search?: string) => Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getBlogById: (blogId: string) => Promise<import("mongodb").WithId<import("bson").Document> | null>;
    updateBlog: (blogId: string, data: any) => Promise<import("mongodb").UpdateResult<import("bson").Document>>;
    deleteBlog: (blogId: string) => Promise<import("mongodb").DeleteResult>;
    addCategory: (payload: any) => Promise<import("mongodb").InsertOneResult<import("bson").Document>>;
    getCategories: () => Promise<import("mongodb").WithId<import("bson").Document>[]>;
};
//# sourceMappingURL=blog.service.d.ts.map