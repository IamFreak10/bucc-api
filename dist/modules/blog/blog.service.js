"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogService = void 0;
const mongodb_1 = require("mongodb");
const db_1 = require("../../config/db");
const postBlog = async (payload) => {
    const db = (0, db_1.getDB)();
    const collection = db.collection('blogs');
    const finalBlog = {
        ...payload,
        created_at: new Date().toISOString().split('T')[0],
        timestamp: new Date(),
    };
    const result = await collection.insertOne(finalBlog);
    // Eita add kor jate return value te _id thake
    return { _id: result.insertedId, ...finalBlog };
};
const getBlogs = async (category, search) => {
    const db = (0, db_1.getDB)();
    const query = {};
    if (category && category !== 'All') {
        query.category = category;
    }
    if (search) {
        query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { content: { $regex: search, $options: 'i' } },
        ];
    }
    const result = await db
        .collection('blogs')
        .find(query)
        .sort({ timestamp: -1 }) // Recent post age as hobe
        .toArray();
    return result;
};
const getBlogById = async (blogId) => {
    const db = (0, db_1.getDB)();
    const result = await db
        .collection('blogs')
        .findOne({ _id: new mongodb_1.ObjectId(blogId) });
    return result;
};
const updateBlog = async (blogId, data) => {
    const db = (0, db_1.getDB)();
    const result = await db
        .collection('blogs')
        .updateOne({ _id: new mongodb_1.ObjectId(blogId) }, { $set: data });
    return result;
};
const deleteBlog = async (blogId) => {
    const db = (0, db_1.getDB)();
    const result = await db
        .collection('blogs')
        .deleteOne({ _id: new mongodb_1.ObjectId(blogId) });
    return result;
};
// Categories (Like Topics in Notices)
const addCategory = async (payload) => {
    const db = (0, db_1.getDB)();
    return await db.collection('blog_categories').insertOne(payload);
};
const getCategories = async () => {
    const db = (0, db_1.getDB)();
    return await db.collection('blog_categories').find({}).toArray();
};
exports.blogService = {
    postBlog,
    getBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
    addCategory,
    getCategories,
};
//# sourceMappingURL=blog.service.js.map