const request = require('supertest');
const app = require('../server'); // Import your express app
const User = require('../models/userModel');

// We mock the model so we don't need a real JSON file for this integration test
jest.mock('../models/userModel');

describe('Auth Integration', () => {
    test('POST /register should redirect to login on success', async () => {
        User.create.mockResolvedValue(); // Mock successful creation

        const response = await request(app)
            .post('/register')
            .send({ username: 'newuser', password: 'password123' });
	/*if (response.statusCode !== 302) {
        console.log("Status:", response.statusCode);
        console.log("Error Body:", response.text); 
    }*/
    	console.log("Status(from response):", response.statusCode);

        expect(response.statusCode).toBe(302); // Redirect status
        expect(response.headers.location).toBe('/login');
    });

    test('GET /dashboard should redirect if not logged in', async () => {
        const response = await request(app).get('/dashboard');
        expect(response.statusCode).toBe(302);
        expect(response.headers.location).toBe('/login');
    });
});

