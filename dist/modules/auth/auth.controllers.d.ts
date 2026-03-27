import { Request, Response } from 'express';
export declare const authController: {
    userLogin: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    googleLoginSuccess: (req: Request, res: Response) => Promise<void>;
};
//# sourceMappingURL=auth.controllers.d.ts.map