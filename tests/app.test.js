const request = require('supertest');
const app = require('../src/app');

test('GET / should return message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
});

test('GET /api/users should return users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toBe(200);
});