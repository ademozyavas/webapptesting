const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Middleware to protect the dashboard
const isAuthenticated = (req, res, next) => {
    if (req.session.userId) return next();
    res.redirect('/login');
};

router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);

router.get('/register', (req, res) => res.render('register'));
router.post('/register', authController.postRegister);

router.get('/dashboard', isAuthenticated, (req, res) => {
    res.render('dashboard', { username: req.session.username });
});

router.get('/logout', authController.logout);

module.exports = router;

