import express from 'express';
import { committeeController } from './committee.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

// Public route: Member list dekhar jonno
router.get('/', committeeController.getCommittees);

// Admin only: Member add ar delete
router.post('/add-member', auth('admin'), committeeController.addMember);
router.delete(
  '/:committeeName/:memberId',
  auth('admin'),
  committeeController.deleteMember
);
router.patch(
  '/update-member/:id',
  auth('admin'),
  committeeController.updateMember
);

export const committeeRoutes = router;
