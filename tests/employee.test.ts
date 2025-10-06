import request from 'supertest';
import app from '../src/app';

describe('Employee Test', () => {
    it('should get employee by id with correct fields', async () => {
        const employee = { id: 1 }; // Using employee fixture concept
        const res = await request(app).get(`/v1/employees/${employee.id}`);

        expect(res.statusCode).toEqual(200);

        const jsonResponse = res.body;
        expect(jsonResponse.id).toEqual(1);
        expect(jsonResponse.firstName).toBeDefined();
        expect(jsonResponse.lastName).toBeDefined();
        expect(jsonResponse.date_of_birth).toBeDefined();
        expect(jsonResponse.secret).toBeUndefined();
    });

    it('should return 404 for non-existent employee', async () => {
        const res = await request(app).get('/v1/employees/0');
        expect(res.statusCode).toEqual(404);
    });

    it('should update employee first name only', async () => {
        const employee = { id: 1 };
        let res = await request(app)
            .patch(`/v1/employees/${employee.id}`)
            .send({ firstName: 'John' });
        expect(res.statusCode).toEqual(204);

        // Verify the change
        res = await request(app).get(`/v1/employees/${employee.id}`);
        const jsonResponse = res.body;
        expect(jsonResponse.firstName).toEqual('John');
    });

    it('should update employee last name only', async () => {
        const employee = { id: 1 };
        let res = await request(app)
            .patch(`/v1/employees/${employee.id}`)
            .send({ lastName: 'Doe' });
        expect(res.statusCode).toEqual(204);

        // Verify the change
        res = await request(app).get(`/v1/employees/${employee.id}`);
        const jsonResponse = res.body;
        expect(jsonResponse.lastName).toEqual('Doe');
    });

    it('should update both first and last name', async () => {
        const employee = { id: 1 };
        let res = await request(app)
            .patch(`/v1/employees/${employee.id}`)
            .send({ firstName: 'John', lastName: 'Doe' });
        expect(res.statusCode).toEqual(204);

        // Verify the changes
        res = await request(app).get(`/v1/employees/${employee.id}`);
        const jsonResponse = res.body;
        expect(jsonResponse.firstName).toEqual('John');
        expect(jsonResponse.lastName).toEqual('Doe');
    });

    it('should return 400 when first name is empty', async () => {
        const employee = { id: 1 };
        const res = await request(app)
            .patch(`/v1/employees/${employee.id}`)
            .send({ firstName: '' });
        expect(res.statusCode).toEqual(400);
    });

    it('should return 400 when first name is null', async () => {
        const employee = { id: 1 };
        const res = await request(app)
            .patch(`/v1/employees/${employee.id}`)
            .send({ firstName: null });
        expect(res.statusCode).toEqual(400);
    });

    it('should return 400 when last name is empty', async () => {
        const employee = { id: 1 };
        const res = await request(app)
            .patch(`/v1/employees/${employee.id}`)
            .send({ lastName: '' });
        expect(res.statusCode).toEqual(400);
    });

    it('should return 400 when last name is null', async () => {
        const employee = { id: 1 };
        const res = await request(app)
            .patch(`/v1/employees/${employee.id}`)
            .send({ lastName: null });
        expect(res.statusCode).toEqual(400);
    });

    it('should return 404 when updating non-existent employee', async () => {
        const res = await request(app)
            .patch('/v1/employees/0')
            .send({ firstName: 'John' });
        expect(res.statusCode).toEqual(404);
    });
});