"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const config_1 = require("../../config");
const db_1 = require("../../config/db");
const createUser = async (payload) => {
    const { name, email, password, role = 'user', gender, age, phone, photo_url, } = payload;
    const db = (0, db_1.getDB)();
    const hashedPassword = await config_1.bcrypT.hash(password, 10);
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
    }
    catch (error) {
        throw error;
    }
};
const updateProfile = async (email, payload) => {
    const db = (0, db_1.getDB)();
    const { name, gender, age, phone, photo_url } = payload;
    const result = await db.collection('users').findOneAndUpdate({ email }, {
        $set: {
            ...(name && { name }),
            ...(gender && { gender }),
            ...(age && { age }),
            ...(phone && { phone }),
            ...(photo_url && { photo_url }),
            updated_at: new Date(),
        },
    }, { returnDocument: 'after', projection: { password: 0 } });
    // মঙ্গোডিবির অবজেক্ট থেকে সরাসরি ডাটা পাঠানো
    if (result) {
        const { _id, ...rest } = result;
        return { id: _id, ...rest };
    }
    return null;
};
const getMyProfileByEmail = async (email) => {
    const db = (0, db_1.getDB)();
    const result = await db.collection('users').findOne({ email }, { projection: { password: 0 } });
    if (result) {
        const { _id, ...rest } = result;
        return { id: _id, ...rest };
    }
    return null;
};
exports.userService = {
    createUser,
    updateProfile,
    getMyProfileByEmail,
};
//# sourceMappingURL=user.service.js.map