import express from 'express';
import { uploadDocument } from './doc.controller';

import auth from '../../middlewares/auth';

const router = express.Router();

// doc.routes.ts
router.post('/', auth('admin'), uploadDocument);

export const gdriveRoutes = router;
