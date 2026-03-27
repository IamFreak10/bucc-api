export declare const noticeService: {
    postNotice: (payload: any) => Promise<import("mongodb").InsertOneResult<import("bson").Document>>;
    addTopic: (payload: any) => Promise<import("mongodb").InsertOneResult<import("bson").Document>>;
    getTopic: () => Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getNotice: (topic?: string, search?: string) => Promise<import("mongodb").WithId<import("bson").Document>[]>;
    deleteNotice: (noticeId: string) => Promise<import("mongodb").DeleteResult>;
    deleteTopic: (topicId: string) => Promise<import("mongodb").DeleteResult>;
    updateNotice: (noticeId: string, data: any) => Promise<import("mongodb").UpdateResult<import("bson").Document>>;
    getNoticeById: (noticeId: string) => Promise<import("mongodb").WithId<import("bson").Document> | null>;
};
//# sourceMappingURL=notice.service.d.ts.map