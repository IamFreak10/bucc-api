"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventService = void 0;
const mongodb_1 = require("mongodb");
const db_1 = require("../../config/db");
const postEvent = async (payload) => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('events');
    const finalEvent = {
        ...payload,
        created_at: new Date().toISOString().split('T')[0],
        timestamp: new Date(),
    };
    const result = await collection.insertOne(finalEvent);
    return result;
};
const getEvents = async (search) => {
    const query = {};
    if (search) {
        query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { category: { $regex: search, $options: 'i' } },
            { venue: { $regex: search, $options: 'i' } },
        ];
    }
    const result = await (0, db_1.getDB)()
        .collection('events')
        .find(query)
        .sort({ date: 1 }) // ইভেন্ট ডেট অনুযায়ী সর্ট
        .toArray();
    return result;
};
const getEventById = async (id) => {
    const db = (0, db_1.getDB)();
    const result = await db.collection('events').findOne({ _id: new mongodb_1.ObjectId(id) });
    return result;
};
const updateEvent = async (id, data) => {
    const db = (0, db_1.getDB)();
    const result = await db.collection('events').updateOne({ _id: new mongodb_1.ObjectId(id) }, { $set: data });
    return result;
};
const deleteEvent = async (id) => {
    const db = (0, db_1.getDB)();
    const result = await db.collection('events').deleteOne({ _id: new mongodb_1.ObjectId(id) });
    return result;
};
exports.eventService = {
    postEvent,
    getEvents,
    getEventById,
    updateEvent,
    deleteEvent,
};
//# sourceMappingURL=event.service.js.map