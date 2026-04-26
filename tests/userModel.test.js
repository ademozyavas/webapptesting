const User = require('../models/userModel');
const fs = require('fs/promises');

// Mock the file system
jest.mock('fs/promises');

describe('User Model', () => {
    beforeEach(() => {
        jest.clearAllMocks(); // Clear history between tests
    });

    test('findAll should return an empty array if file is empty', async () => {
        fs.readFile.mockResolvedValue('[]'); // Simulate empty JSON file
        const users = await User.findAll();
        expect(users).toEqual([]);
        expect(fs.readFile).toHaveBeenCalled();
    });

    test('create should call writeFile with new user data', async () => {
        fs.readFile.mockResolvedValue('[]'); // Start with no users
        fs.writeFile.mockResolvedValue();    // Simulate successful write
        
        const newUser = { id: 1, username: 'tester' };
        await User.create(newUser);
        
        // Verify writeFile was called with our new user
        expect(fs.writeFile).toHaveBeenCalledWith(
            expect.any(String), 
            expect.stringContaining('"username": "tester"')
        );
    });
});

