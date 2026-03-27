import { ObjectId } from 'mongodb';
import { getDB } from '../../config/db';


const addMember = async (payload: any) => {
  const db = getDB();
  const { committeeName, ...memberData } = payload;
  
  const memberWithId = {
    ...memberData,
    _id: new ObjectId(), 
    joined_at: new Date().toISOString()
  };

  
  const result = await db.collection('committees').updateOne(
    { committeeName: committeeName },
    { $push: { members: memberWithId } as any },
    { upsert: true }
  );
  return result;
};


const getAllCommittees = async () => {
  const db = getDB();
  return await db.collection('committees').find({}).toArray();
};


const getCommitteeByName = async (name: string) => {
  const db = getDB();
  return await db.collection('committees').findOne({ committeeName: name });
};


const deleteMember = async (committeeName: string, memberId: string) => {
  const db = getDB();
  return await db.collection('committees').updateOne(
    { committeeName: committeeName },
    { $pull: { members: { _id: new ObjectId(memberId) } } as any }
  );
};

const updateMember = async (memberId: string, payload: any) => {
  const db = getDB();
  const { committeeName, ...updateData } = payload;
  
  // Specific member update logic inside the array
  return await db.collection('committees').updateOne(
    { "members._id": new ObjectId(memberId) },
    { $set: { "members.$": { ...updateData, _id: new ObjectId(memberId) } } }
  );
};

export const committeeService = {
  addMember,
  getAllCommittees,
  getCommitteeByName,
  deleteMember,
  updateMember
};