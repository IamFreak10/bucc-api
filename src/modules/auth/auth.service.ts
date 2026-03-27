import config, { bcrypT } from '../../config';
import { getDB } from '../../config/db';
import jwt from 'jsonwebtoken';

const loginUser = async (email: string, password: string) => {
  const db = getDB();

  const user = await db.collection('user').findOne({ email });

  if (!user) {
    return null;
  }

  const isValid = await bcrypT.compare(password, user.password);
  if (!isValid) {
    return null;
  }

  const token = jwt.sign(
    {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    config.jwtsecret as string,
    {
      expiresIn: '7d',
    }
  );

  const { password: _, _id, ...userWithoutPassword } = user as any;

  return {
    token,
    user: { id: _id, ...userWithoutPassword },
  };
};

const findOrCreateGoogleUser = async (data: any) => {
  const db = getDB();
  const { name, email, googleId, photoUrl, gender } = data;

  let user = (await db
    .collection('user')
    .findOne({ google_id: googleId })) as any;

  if (!user) {
    user = (await db.collection('user').findOne({ email })) as any;

    if (user) {
      const updatedUser = await db.collection('user').findOneAndUpdate(
        { email },
        {
          $set: {
            google_id: googleId,
            gender: user.gender || gender,
            photo_url: user.photo_url || photoUrl,
            updated_at: new Date(),
          },
        },
        { returnDocument: 'after' }
      );
      user = updatedUser;
    } else {
      const newUser: any = {
        name,
        email,
        password: '',
        google_id: googleId,
        role: 'user',
        gender,
        age: null,
        phone: null,
        photo_url: photoUrl,
        created_at: new Date(),
        updated_at: new Date(),
      };

      const result = await db.collection('user').insertOne(newUser);
      user = { id: result.insertedId, ...newUser };
    }
  }

  // ফাইনাল রিটার্ন ফরম্যাট সেট করা
  if (user && user._id) {
    const { _id, ...rest } = user;
    return { user: { id: _id, ...rest } };
  }

  return { user };
};

export const authService = {
  loginUser,
  findOrCreateGoogleUser,
};
