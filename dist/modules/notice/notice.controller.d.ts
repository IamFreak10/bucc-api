import { Request, Response } from 'express';
export declare const noticeController: {
    postNotice: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    addTopic: (req: Request, res: Response) => Promise<void>;
    getTopic: (req: Request, res: Response) => Promise<void>;
    getNotice: (req: Request, res: Response) => Promise<void>;
    deleteNotice: (req: Request, res: Response) => Promise<void>;
    deleteTopic: (req: Request, res: Response) => Promise<void>;
    updateNotice: (req: Request, res: Response) => Promise<void>;
    getNoticeById: (req: Request, res: Response) => Promise<void>;
};
//# sourceMappingURL=notice.controller.d.ts.map