const bcrypt = require('bcryptjs');
const User = require('../models/userModel');

exports.getLogin = (req, res) => res.render('login');

exports.postLogin = async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findByUsername(username);

    if (user && await bcrypt.compare(password, user.password)) {
        // Create session on server
        req.session.userId = user.id;
        req.session.username = user.username;
        return res.redirect('/dashboard');
    }
    res.send("Invalid credentials");
};

exports.postRegister = async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ id: Date.now(), username, password: hashedPassword });
    res.redirect('/login');
};

exports.logout = (req, res) => {
    req.session.destroy(() => res.redirect('/login'));
};

