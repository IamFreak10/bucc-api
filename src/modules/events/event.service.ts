import { ObjectId } from 'mongodb';
import { getDB } from '../../config/db';

const postEvent = async (payload: any) => {
  const db = getDB();
  const collection = db.collection('events');

  const finalEvent = {
    ...payload,
    created_at: new Date().toISOString().split('T')[0],
    timestamp: new Date(),
  };

  const result = await collection.insertOne(finalEvent);
  return result;
};

const getEvents = async (search?: string) => {
  const query: any = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
      { venue: { $regex: search, $options: 'i' } },
    ];
  }

  const result = await getDB()
    .collection('events')
    .find(query)
    .sort({ date: 1 }) // ইভেন্ট ডেট অনুযায়ী সর্ট
    .toArray();

  return result;
};

const getEventById = async (id: string) => {
  const db = getDB();
  const result = await db.collection('events').findOne({ _id: new ObjectId(id) });
  return result;
};

const updateEvent = async (id: string, data: any) => {
  const db = getDB();
  const result = await db.collection('events').updateOne(
    { _id: new ObjectId(id) },
    { $set: data }
  );
  return result;
};

const deleteEvent = async (id: string) => {
  const db = getDB();
  const result = await db.collection('events').deleteOne({ _id: new ObjectId(id) });
  return result;
};

export const eventService = {
  postEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};