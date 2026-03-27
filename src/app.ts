import express from 'express';
import cors from 'cors';
import { userRoutes } from './modules/user/user.routes';
import { uploadRoute } from './modules/upload/upload.routes';
import { authRoutes } from './modules/auth/auth.routes';
import loger from './middlewares/loger';
import passport from 'passport';
import './config/passport.config';
import { noticeRoutes } from './modules/notice/notice.routes';
import { gdriveRoutes } from './modules/doc/doc.routes';
import { eventRoutes } from './modules/events/event.routes';
import { blogRoutes } from './modules/blog/blog.routes';
import { committeeRoutes } from './modules/comittee/committee.routes';
import connectDB from './config/db';
export const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
// parser
app.use(express.json());

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error('DB Connection Middleware Error:', error);
    res
      .status(500)
      .json({ message: 'Internal Server Error: Database Connection Failed' });
  }
});

app.use(passport.initialize());
// User routes
app.use('/users', userRoutes);
// Upload API
app.use('/upload', loger, uploadRoute);
// authroutes
app.use('/auth', authRoutes);

// Gdrive routes
app.use('/gdrive', gdriveRoutes);

// Event routes
app.use('/events', eventRoutes);
// Notice routes
app.use('/notice', noticeRoutes);

// Blog routes
app.use('/blogs', blogRoutes);

// Committee routes
app.use('/committee', committeeRoutes);

app.get('/', (req, res) => {
  res.send('BUCC api is running');
});
export default app;
