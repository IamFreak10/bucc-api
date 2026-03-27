"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const config_1 = __importStar(require("../../config"));
const db_1 = require("../../config/db");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const loginUser = async (email, password) => {
    const db = (0, db_1.getDB)();
    const user = await db.collection('user').findOne({ email });
    if (!user) {
        return null;
    }
    const isValid = await config_1.bcrypT.compare(password, user.password);
    if (!isValid) {
        return null;
    }
    const token = jsonwebtoken_1.default.sign({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
    }, config_1.default.jwtsecret, {
        expiresIn: '7d',
    });
    const { password: _, _id, ...userWithoutPassword } = user;
    return {
        token,
        user: { id: _id, ...userWithoutPassword },
    };
};
const findOrCreateGoogleUser = async (data) => {
    const db = (0, db_1.getDB)();
    const { name, email, googleId, photoUrl, gender } = data;
    let user = (await db
        .collection('user')
        .findOne({ google_id: googleId }));
    if (!user) {
        user = (await db.collection('user').findOne({ email }));
        if (user) {
            const updatedUser = await db.collection('user').findOneAndUpdate({ email }, {
                $set: {
                    google_id: googleId,
                    gender: user.gender || gender,
                    photo_url: user.photo_url || photoUrl,
                    updated_at: new Date(),
                },
            }, { returnDocument: 'after' });
            user = updatedUser;
        }
        else {
            const newUser = {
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
exports.authService = {
    loginUser,
    findOrCreateGoogleUser,
};
//# sourceMappingURL=auth.service.js.map