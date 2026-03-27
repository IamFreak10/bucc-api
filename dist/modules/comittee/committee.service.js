"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.committeeService = void 0;
const mongodb_1 = require("mongodb");
const db_1 = require("../../config/db");
const addMember = async (payload) => {
    const db = (0, db_1.getDB)();
    const { committeeName, ...memberData } = payload;
    const memberWithId = {
        ...memberData,
        _id: new mongodb_1.ObjectId(),
        joined_at: new Date().toISOString()
    };
    const result = await db.collection('committees').updateOne({ committeeName: committeeName }, { $push: { members: memberWithId } }, { upsert: true });
    return result;
};
const getAllCommittees = async () => {
    const db = (0, db_1.getDB)();
    return await db.collection('committees').find({}).toArray();
};
const getCommitteeByName = async (name) => {
    const db = (0, db_1.getDB)();
    return await db.collection('committees').findOne({ committeeName: name });
};
const deleteMember = async (committeeName, memberId) => {
    const db = (0, db_1.getDB)();
    return await db.collection('committees').updateOne({ committeeName: committeeName }, { $pull: { members: { _id: new mongodb_1.ObjectId(memberId) } } });
};
const updateMember = async (memberId, payload) => {
    const db = (0, db_1.getDB)();
    const { committeeName, ...updateData } = payload;
    // Specific member update logic inside the array
    return await db.collection('committees').updateOne({ "members._id": new mongodb_1.ObjectId(memberId) }, { $set: { "members.$": { ...updateData, _id: new mongodb_1.ObjectId(memberId) } } });
};
exports.committeeService = {
    addMember,
    getAllCommittees,
    getCommitteeByName,
    deleteMember,
    updateMember
};
//# sourceMappingURL=committee.service.js.map