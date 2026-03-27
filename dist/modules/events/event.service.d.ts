export declare const eventService: {
    postEvent: (payload: any) => Promise<import("mongodb").InsertOneResult<import("bson").Document>>;
    getEvents: (search?: string) => Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getEventById: (id: string) => Promise<import("mongodb").WithId<import("bson").Document> | null>;
    updateEvent: (id: string, data: any) => Promise<import("mongodb").UpdateResult<import("bson").Document>>;
    deleteEvent: (id: string) => Promise<import("mongodb").DeleteResult>;
};
//# sourceMappingURL=event.service.d.ts.map