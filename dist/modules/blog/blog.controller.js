"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogController = void 0;
const blog_service_1 = require("./blog.service");
const postBlog = async (req, res) => {
    try {
        const result = await blog_service_1.blogService.postBlog(req.body);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to post blog', error: err });
    }
};
const getBlogs = async (req, res) => {
    try {
        const category = req.query.category;
        const search = req.query.search;
        const result = await blog_service_1.blogService.getBlogs(category, search);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching blogs', error: err });
    }
};
const getBlogById = async (req, res) => {
    try {
        const result = await blog_service_1.blogService.getBlogById(req.params.id);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Blog not found', error: err });
    }
};
const updateBlog = async (req, res) => {
    try {
        const result = await blog_service_1.blogService.updateBlog(req.params.id, req.body);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to update blog', error: err });
    }
};
const deleteBlog = async (req, res) => {
    try {
        const result = await blog_service_1.blogService.deleteBlog(req.params.id);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Delete failed', error: err });
    }
};
exports.blogController = {
    postBlog,
    getBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
};
//# sourceMappingURL=blog.controller.js.map