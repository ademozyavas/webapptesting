const fs = require('fs/promises');
const path = require('path');
const dbPath = path.join(__dirname, '../data/users.json');

const User = {
    async findAll() {
        try {
            const data = await fs.readFile(dbPath, 'utf-8');
            return JSON.parse(data);
        } catch (e) { return []; }
    },
    async create(newUser) {
        const users = await this.findAll();
        users.push(newUser);
        await fs.writeFile(dbPath, JSON.stringify(users, null, 2));
    },
    async findByUsername(username) {
        const users = await this.findAll();
        return users.find(u => u.username === username);
    }
};
module.exports = User;

