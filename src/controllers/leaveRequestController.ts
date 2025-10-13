import { Request, Response } from 'express';

export class LeaveRequestController {
    // TODO:    Implement me
    //          Accepts a leave_start_date, leave_end_date, employee_id and creates an Application
    //          with those properties.  It should then return the new application with a status code of 200.
    //          If any of the properties are missing in the request body, it should not return the new application
    //          but a status code of 400 and a message indicating which properties are missing.
    //
    // You will need to implement a new model for this handler

    /**
     * POST /v1/leave_requests
     * Create a leave request application
     */
    static async create(req: Request, res: Response) {
        res.json({ message: 'Implement Me!'})
    }

    /**
     * GET /v1/leave_requests/:id
     * Get a leave request by id
     */
    static async show(req: Request, res: Response) {
        res.json({ message: 'Implement Me!'})
    }

    /**
     * GET /leave_requests/search
     * Search leave requests with filters
     */
    static async search(req: Request, res: Response) {
        res.json({ message: 'Implement Me!'})
    }
}