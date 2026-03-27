import { Request, Response } from 'express';
export declare const eventController: {
    postEvent: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    getEvents: (req: Request, res: Response) => Promise<void>;
    getEventById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateEvent: (req: Request, res: Response) => Promise<void>;
    deleteEvent: (req: Request, res: Response) => Promise<void>;
};
//# sourceMappingURL=event.controller.d.ts.map