import express from 'express';

import auth from '../../middlewares/auth';
import { eventController } from './event.controller';

const router = express.Router();

// Public routes
router.get('/', eventController.getEvents);
router.get('/:id', eventController.getEventById);

// Admin only routes
router.post('/', auth('admin'), eventController.postEvent);
router.patch('/:id', auth('admin'), eventController.updateEvent);
router.delete('/:id', auth('admin'), eventController.deleteEvent);

export const eventRoutes = router;