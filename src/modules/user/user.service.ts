import { bcrypT } from '../../config';
import { getDB } from '../../config/db';
import IUserPayload from './IUserPayload';

const createUser = async (payload: IUserPayload) => {
  const {
    name,
    email,
    password,
    role = 'user',
    gender,
    age,
    phone,
    photo_url,
  } = payload;

  const db = getDB();
  const hashedPassword = await bcrypT.hash(password, 10);

  const newUser = {
    name,
    email,
    password: hashedPassword,
    role,
    gender,
    age,
    phone,
    photo_url,
    created_at: new Date(),
    updated_at: new Date(),
  };

  try {
    const result = await db.collection('user').insertOne(newUser);
    
    
    return { 
      id: result.insertedId, 
      name, 
      email, 
      role, 
      gender, 
      age, 
      phone, 
      photo_url, 
      created_at: newUser.created_at 
    };
  } catch (error) {
    throw error;
  }
};

const updateProfile = async (email: string, payload: any) => {
  const db = getDB();
  const { name, gender, age, phone, photo_url } = payload;

  const result = await db.collection('users').findOneAndUpdate(
    { email },
    {
      $set: {
        ...(name && { name }),
        ...(gender && { gender }),
        ...(age && { age }),
        ...(phone && { phone }),
        ...(photo_url && { photo_url }),
        updated_at: new Date(),
      },
    },
    { returnDocument: 'after', projection: { password: 0 } }
  );

  // মঙ্গোডিবির অবজেক্ট থেকে সরাসরি ডাটা পাঠানো
  if (result) {
    const { _id, ...rest } = result;
    return { id: _id, ...rest };
  }
  return null;
};

const getMyProfileByEmail = async (email: string) => {
  const db = getDB();
  const result = await db.collection('users').findOne(
    { email },
    { projection: { password: 0 } }
  );

  if (result) {
    const { _id, ...rest } = result;
    return { id: _id, ...rest };
  }
  return null;
};

export const userService = {
  createUser,
  updateProfile,
  getMyProfileByEmail,
};