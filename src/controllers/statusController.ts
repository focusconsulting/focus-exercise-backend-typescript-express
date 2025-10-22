import { Request, Response } from 'express';

export class StatusController {
    /**
     * GET /v1/status
     * Check API status
     */
    static async show(req: Request, res: Response) {
        res.json({ message: 'API is up and running' });
    }
}