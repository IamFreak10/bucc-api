"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.noticeService = void 0;
const mongodb_1 = require("mongodb");
const db_1 = require("../../config/db");
const postNotice = async (payload) => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('notices');
    const finalNotice = {
        ...payload,
        author: payload.author || 'Admin',
        created_at: new Date().toISOString().split('T')[0], // YYYY-MM-DD
        timestamp: new Date(),
    };
    const result = await collection.insertOne(finalNotice);
    return result;
};
const addTopic = async (payload) => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('topics');
    const result = await collection.insertOne(payload);
    return result;
};
const deleteTopic = async (topicId) => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('topics');
    const result = await collection.deleteOne({ _id: new mongodb_1.ObjectId(topicId) });
    return result;
};
const getTopic = async () => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('topics');
    const result = await collection.find({}).toArray();
    return result;
};
const getNotice = async (topic, search) => {
    const query = {};
    if (topic && topic !== 'All') {
        query.topic = topic;
    }
    if (search) {
        query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { content: { $regex: search, $options: 'i' } },
        ];
    }
    const result = await (0, db_1.getDB)()
        .collection('notices')
        .find(query)
        .sort({ created_at: -1 })
        .toArray();
    return result;
};
const deleteNotice = async (noticeId) => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('notices');
    const result = await collection.deleteOne({ _id: new mongodb_1.ObjectId(noticeId) });
    return result;
};
const updateNotice = async (noticeId, data) => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('notices');
    const result = await collection.updateOne({ _id: new mongodb_1.ObjectId(noticeId) }, { $set: data });
    return result;
};
const getNoticeById = async (noticeId) => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('notices');
    const result = await collection.findOne({ _id: new mongodb_1.ObjectId(noticeId) });
    return result;
};
exports.noticeService = {
    postNotice,
    addTopic,
    getTopic,
    getNotice,
    deleteNotice,
    deleteTopic,
    updateNotice,
    getNoticeById
};
//# sourceMappingURL=notice.service.js.map