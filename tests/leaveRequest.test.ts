import request from 'supertest';
import app from '../src/app';

describe('Leave Request Test', () => {
    it('should get leave request by id with correct fields', async () => {
        const employee = { id: 1 };

        // First create a leave request
        let res = await request(app)
            .post('/v1/leave_requests')
            .send({
                leaveStartDate: '2024-02-01',
                leaveEndDate: '2024-02-05',
                employeeId: employee.id
            });

        expect(res.statusCode).toEqual(200);
        const createdRequest = res.body;

        // Then fetch it
        res = await request(app).get(`/v1/leave_requests/${createdRequest.id}`);

        expect(res.statusCode).toEqual(200);
        const jsonResponse = res.body;
        expect(jsonResponse.leaveStartDate).toEqual('2024-02-01');
        expect(jsonResponse.leaveEndDate).toEqual('2024-02-05');
        expect(jsonResponse.employeeId).toEqual(employee.id);
    });

    it('should create leave request with valid dates and existing employee', async () => {
        const employee = { id: 1 };
        const res = await request(app)
            .post('/v1/leave_requests')
            .send({
                leaveStartDate: '2024-02-01',
                leaveEndDate: '2024-02-05',
                employeeId: employee.id
            });

        expect(res.statusCode).toEqual(200);

        const jsonResponse = res.body;
        expect(jsonResponse.leaveStartDate).toEqual('2024-02-01');
        expect(jsonResponse.leaveEndDate).toEqual('2024-02-05');
        expect(jsonResponse.employeeId).toEqual(employee.id);
    });

    it('should return 400 when leave start date is after end date', async () => {
        const employee = { id: 1 };
        const res = await request(app)
            .post('/v1/leave_requests')
            .send({
                leaveStartDate: '2024-02-05',
                leaveEndDate: '2024-02-01',
                employeeId: employee.id
            });

        expect(res.statusCode).toEqual(400);

        const jsonResponse = res.body;
        expect(jsonResponse.message).toContain('Leave start date cannot be after leave end date');
    });

    it('should return 400 when leave start date equals end date', async () => {
        const employee = { id: 1 };
        const res = await request(app)
            .post('/v1/leave_requests')
            .send({
                leaveStartDate: '2024-02-01',
                leaveEndDate: '2024-02-01',
                employeeId: employee.id
            });

        expect(res.statusCode).toEqual(400);

        const jsonResponse = res.body;
        expect(jsonResponse.message).toContain('Leave start date cannot be the same as leave end date');
    });

    it('should return 404 when employee does not exist', async () => {
        const res = await request(app)
            .post('/v1/leave_requests')
            .send({
                leaveStartDate: '2024-02-01',
                leaveEndDate: '2024-02-05',
                employeeId: 0
            });

        expect(res.statusCode).toEqual(404);

        const jsonResponse = res.body;
        expect(jsonResponse.message).toContain('Employee not found');
    });

    it('should search leave requests by employee id', async () => {
        const employee = { id: 1 };

        // First create a leave request to search for
        let res = await request(app)
            .post('/v1/leave_requests')
            .send({
                leaveStartDate: '2024-02-01',
                leaveEndDate: '2024-02-05',
                employeeId: employee.id
            });
        expect(res.statusCode).toEqual(200);

        // Then search for it
        res = await request(app)
            .post('/v1/leave_requests/search')
            .send({
                employeeId: employee.id
            });
        expect(res.statusCode).toEqual(200);

        const responseBody = res.body;
        expect(Array.isArray(responseBody)).toBe(true);
        expect(responseBody.every((request: any) => request.employeeId === employee.id)).toBe(true);
    });

    it('should search leave requests by start date', async () => {
        const employee = { id: 1 };

        // First create a leave request to search for
        let res = await request(app)
            .post('/v1/leave_requests')
            .send({
                leaveStartDate: '2024-02-01',
                leaveEndDate: '2024-02-05',
                employeeId: employee.id
            });
        expect(res.statusCode).toEqual(200);

        // Then search for it
        res = await request(app)
            .post('/v1/leave_requests/search')
            .send({
                leaveStartDate: '2024-02-01'
            });
        expect(res.statusCode).toEqual(200);

        const responseBody = res.body;
        expect(Array.isArray(responseBody)).toBe(true);
        expect(responseBody.every((request: any) => request.leaveStartDate === '2024-02-01')).toBe(true);
    });

    it('should search leave requests by end date', async () => {
        const employee = { id: 1 };

        // First create a leave request to search for
        let res = await request(app)
            .post('/v1/leave_requests')
            .send({
                leaveStartDate: '2024-02-01',
                leaveEndDate: '2024-02-05',
                employeeId: employee.id
            });
        expect(res.statusCode).toEqual(200);

        // Then search for it
        res = await request(app)
            .post('/v1/leave_requests/search')
            .send({
                leaveEndDate: '2024-02-05'
            });
        expect(res.statusCode).toEqual(200);

        const responseBody = res.body;
        expect(Array.isArray(responseBody)).toBe(true);
        expect(responseBody.every((request: any) => request.leaveEndDate === '2024-02-05')).toBe(true);
    });
});