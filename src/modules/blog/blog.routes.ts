import express from 'express';
import { blogController } from './blog.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

// Admin Only actions
router.post('/', auth('admin'), blogController.postBlog);
router.patch('/:id', auth('admin'), blogController.updateBlog);
router.delete('/:id', auth('admin'), blogController.deleteBlog);

// Public actions
router.get('/', blogController.getBlogs);
router.get('/:id', blogController.getBlogById);

export const blogRoutes = router;