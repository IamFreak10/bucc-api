import { Request, Response } from 'express';
import { noticeService } from './notice.service';

const addTopic = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const result = await noticeService.addTopic(data);

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add topic', error: err });
  }
};

const deleteTopic = async (req: Request, res: Response) => {
  try {
    const topicId = req.params.id;
    const result = await noticeService.deleteTopic(topicId as string);

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete topic', error: err });
  }
};
const postNotice = async (req: Request, res: Response) => {
  try {
    const data = req.body;

    if (!data.title || !data.content) {
      return res
        .status(400)
        .json({ message: 'Title and content are required' });
    }

    const result = await noticeService.postNotice(data);

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to post notice', error: err });
  }
};

const getTopic = async (req: Request, res: Response) => {
  try {
    const result = await noticeService.getTopic();

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get topic', error: err });
  }
};

const getNotice = async (req: Request, res: Response) => {
  try {
    const topic = req.query.topic as string;
    const search = req.query.search as string;

    const result = await noticeService.getNotice(topic, search);

    res.status(200).json(result);
  } catch (err) {
    
    res.status(500).json({
      message: 'Failed to get notice',
      error: err instanceof Error ? err.message : err,
    });
  }
};

const deleteNotice = async (req: Request, res: Response) => {
  try {
    const noticeId = req.params.id;
    const result = await noticeService.deleteNotice(noticeId as string);
    
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete notice', error: err });
  }
};

const updateNotice = async (req: Request, res: Response) => {
  try {
    const noticeId = req.params.id;
    const data = req.body;
    const result = await noticeService.updateNotice(noticeId as string, data);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update notice', error: err });
  }
};

const getNoticeById = async (req: Request, res: Response) => {
  try {
    const noticeId = req.params.id;
    const result = await noticeService.getNoticeById(noticeId as string);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get notice', error: err });
  }
};
export const noticeController = {
  postNotice,
  addTopic,
  getTopic,
  getNotice,
  deleteNotice,
  deleteTopic,
  updateNotice,
  getNoticeById,
};
