"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.noticeController = void 0;
const notice_service_1 = require("./notice.service");
const addTopic = async (req, res) => {
    try {
        const data = req.body;
        const result = await notice_service_1.noticeService.addTopic(data);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to add topic', error: err });
    }
};
const deleteTopic = async (req, res) => {
    try {
        const topicId = req.params.id;
        const result = await notice_service_1.noticeService.deleteTopic(topicId);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to delete topic', error: err });
    }
};
const postNotice = async (req, res) => {
    try {
        const data = req.body;
        if (!data.title || !data.content) {
            return res
                .status(400)
                .json({ message: 'Title and content are required' });
        }
        const result = await notice_service_1.noticeService.postNotice(data);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to post notice', error: err });
    }
};
const getTopic = async (req, res) => {
    try {
        const result = await notice_service_1.noticeService.getTopic();
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to get topic', error: err });
    }
};
const getNotice = async (req, res) => {
    try {
        const topic = req.query.topic;
        const search = req.query.search;
        const result = await notice_service_1.noticeService.getNotice(topic, search);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({
            message: 'Failed to get notice',
            error: err instanceof Error ? err.message : err,
        });
    }
};
const deleteNotice = async (req, res) => {
    try {
        const noticeId = req.params.id;
        const result = await notice_service_1.noticeService.deleteNotice(noticeId);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to delete notice', error: err });
    }
};
const updateNotice = async (req, res) => {
    try {
        const noticeId = req.params.id;
        const data = req.body;
        const result = await notice_service_1.noticeService.updateNotice(noticeId, data);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to update notice', error: err });
    }
};
const getNoticeById = async (req, res) => {
    try {
        const noticeId = req.params.id;
        const result = await notice_service_1.noticeService.getNoticeById(noticeId);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to get notice', error: err });
    }
};
exports.noticeController = {
    postNotice,
    addTopic,
    getTopic,
    getNotice,
    deleteNotice,
    deleteTopic,
    updateNotice,
    getNoticeById,
};
//# sourceMappingURL=notice.controller.js.map