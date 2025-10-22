import request from 'supertest';
import app from '../src/app';

describe('Status Test', () => {
    it('should get status', async () => {
        const res = await request(app).get('/v1/status');
        expect(res.statusCode).toEqual(200);
        expect(res.headers['content-type']).toMatch(/application\/json/);
        const responseJson = res.body;
        expect(responseJson.message).toEqual('API is up and running');
    });
});