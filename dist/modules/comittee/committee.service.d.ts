export declare const committeeService: {
    addMember: (payload: any) => Promise<import("mongodb").UpdateResult<import("bson").Document>>;
    getAllCommittees: () => Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getCommitteeByName: (name: string) => Promise<import("mongodb").WithId<import("bson").Document> | null>;
    deleteMember: (committeeName: string, memberId: string) => Promise<import("mongodb").UpdateResult<import("bson").Document>>;
    updateMember: (memberId: string, payload: any) => Promise<import("mongodb").UpdateResult<import("bson").Document>>;
};
//# sourceMappingURL=committee.service.d.ts.map