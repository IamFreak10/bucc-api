import { ObjectId } from 'mongodb';
import { getDB } from '../../config/db';

const postBlog = async (payload: any) => {
  const db = getDB();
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

const getBlogs = async (category?: string, search?: string) => {
  const db = getDB();
  const query: any = {};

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

const getBlogById = async (blogId: string) => {
  const db = getDB();
  const result = await db
    .collection('blogs')
    .findOne({ _id: new ObjectId(blogId) });
  return result;
};

const updateBlog = async (blogId: string, data: any) => {
  const db = getDB();
  const result = await db
    .collection('blogs')
    .updateOne({ _id: new ObjectId(blogId) }, { $set: data });
  return result;
};

const deleteBlog = async (blogId: string) => {
  const db = getDB();
  const result = await db
    .collection('blogs')
    .deleteOne({ _id: new ObjectId(blogId) });
  return result;
};

// Categories (Like Topics in Notices)
const addCategory = async (payload: any) => {
  const db = getDB();
  return await db.collection('blog_categories').insertOne(payload);
};

const getCategories = async () => {
  const db = getDB();
  return await db.collection('blog_categories').find({}).toArray();
};

export const blogService = {
  postBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  addCategory,
  getCategories,
};
