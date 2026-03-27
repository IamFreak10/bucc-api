"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventController = void 0;
const event_service_1 = require("./event.service");
const postEvent = async (req, res) => {
    try {
        const data = req.body;
        if (!data.title || !data.date || !data.venue) {
            return res.status(400).json({ message: 'Title, Date, and Venue are required' });
        }
        const result = await event_service_1.eventService.postEvent(data);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to post event', error: err });
    }
};
const getEvents = async (req, res) => {
    try {
        const search = req.query.search;
        const result = await event_service_1.eventService.getEvents(search);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to get events', error: err });
    }
};
const getEventById = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await event_service_1.eventService.getEventById(id);
        if (!result)
            return res.status(404).json({ message: 'Event not found' });
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to get event details', error: err });
    }
};
const updateEvent = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const result = await event_service_1.eventService.updateEvent(id, data);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to update event', error: err });
    }
};
const deleteEvent = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await event_service_1.eventService.deleteEvent(id);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to delete event', error: err });
    }
};
exports.eventController = {
    postEvent,
    getEvents,
    getEventById,
    updateEvent,
    deleteEvent,
};
//# sourceMappingURL=event.controller.js.map