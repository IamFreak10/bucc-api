import { ObjectId } from 'mongodb';
import { getDB } from '../../config/db';

const postNotice = async (payload: any) => {
  const db = getDB();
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
const addTopic = async (payload: any) => {
  const db = getDB();
  const collection = db.collection('topics');

  const result = await collection.insertOne(payload);
  return result;
};
const deleteTopic = async (topicId: string) => {
  const db = getDB();
  const collection = db.collection('topics');
  const result = await collection.deleteOne({ _id: new ObjectId(topicId) });
  return result;
};
const getTopic = async () => {
  const db = getDB();
  const collection = db.collection('topics');
  const result = await collection.find({}).toArray();
  return result;
};

const getNotice = async (topic?: string, search?: string) => {
  const query: any = {};

  if (topic && topic !== 'All') {
    query.topic = topic;
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
    ];
  }

  const result = await getDB()
    .collection('notices')
    .find(query)
    .sort({ created_at: -1 })
    .toArray();

  return result;
};

const deleteNotice = async (noticeId: string) => {
  const db = getDB();
  const collection = db.collection('notices');
  const result = await collection.deleteOne({ _id: new ObjectId(noticeId) });
  return result;
};

const updateNotice = async (noticeId: string, data: any) => {
  const db = getDB();
  const collection = db.collection('notices');
  const result = await collection.updateOne(
    { _id: new ObjectId(noticeId) },
    { $set: data }
  );
  return result;
};

const getNoticeById = async (noticeId: string) => {
  const db = getDB();
  const collection = db.collection('notices');
  const result = await collection.findOne({ _id: new ObjectId(noticeId) });
  return result;
}
export const noticeService = {
  postNotice,
  addTopic,
  getTopic,
  getNotice,
  deleteNotice,
  deleteTopic,
  updateNotice,
  getNoticeById
};
