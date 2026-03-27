import { Request, Response } from 'express';
import { blogService } from './blog.service';

const postBlog = async (req: Request, res: Response) => {
  try {
    const result = await blogService.postBlog(req.body);
    res.status(201).json(result);
  } catch (err) {
    
    res.status(500).json({ message: 'Failed to post blog', error: err });
  }
};

const getBlogs = async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string;
    const search = req.query.search as string;
    const result = await blogService.getBlogs(category, search);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching blogs', error: err });
  }
};

const getBlogById = async (req: Request, res: Response) => {
  try {
    const result = await blogService.getBlogById(req.params.id as string);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Blog not found', error: err });
  }
};

const updateBlog = async (req: Request, res: Response) => {
  try {
    const result = await blogService.updateBlog(
      req.params.id as string,
      req.body
    );
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update blog', error: err });
  }
};

const deleteBlog = async (req: Request, res: Response) => {
  try {
    const result = await blogService.deleteBlog(req.params.id as string);
    
    res.status(200).json(result);
  } catch (err) {
   
    res.status(500).json({ message: 'Delete failed', error: err });
  }
};

export const blogController = {
  postBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};
