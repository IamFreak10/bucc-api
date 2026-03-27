import { Request, Response } from 'express';
import { eventService } from './event.service';


const postEvent = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    if (!data.title || !data.date || !data.venue) {
      return res.status(400).json({ message: 'Title, Date, and Venue are required' });
    }
    const result = await eventService.postEvent(data);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to post event', error: err });
  }
};

const getEvents = async (req: Request, res: Response) => {
  try {
    const search = req.query.search as string;
    const result = await eventService.getEvents(search);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get events', error: err });
  }
};

const getEventById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await eventService.getEventById(id as string);
    if (!result) return res.status(404).json({ message: 'Event not found' });
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get event details', error: err });
  }
};

const updateEvent = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const result = await eventService.updateEvent(id as string, data);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update event', error: err });
  }
};

const deleteEvent = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await eventService.deleteEvent(id as string);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete event', error: err });
  }
};

export const eventController = {
  postEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};