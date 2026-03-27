import express from 'express';
import { noticeController } from './notice.controller';
import auth from '../../middlewares/auth';
const router = express.Router();

router.post('/topic', auth('admin'), noticeController.addTopic);
router.delete('/topic/:id', auth('admin'), noticeController.deleteTopic);
router.post('/', auth('admin'), noticeController.postNotice);
router.get('/', noticeController.getNotice);
router.get('/topic', noticeController.getTopic);
router.delete('/:id', auth('admin'), noticeController.deleteNotice);
router.patch('/:id', auth('admin'), noticeController.updateNotice);
router.get('/:id', noticeController.getNoticeById);

export const noticeRoutes = router;
