"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDB = void 0;
const mongodb_1 = require("mongodb");
const _1 = __importDefault(require("."));
let db;
let client;
const connectDB = async () => {
    if (db)
        return;
    try {
        if (!client) {
            client = new mongodb_1.MongoClient(_1.default.connection_string);
        }
        await client.connect();
        db = client.db(_1.default.database_name);
        console.log('📡 MongoDB Connected');
    }
    catch (error) {
        console.error('❌ Connection Error:', error);
    }
};
// Export ager motoi thakbe, kintu amra ektu check add korbo
const getDB = () => {
    if (!db) {
        console.warn('⚠️ Database call before connection! This causes the error.');
    }
    return db;
};
exports.getDB = getDB;
exports.default = connectDB;
//# sourceMappingURL=db.js.map