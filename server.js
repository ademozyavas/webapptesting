require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const authRoutes = require('./routes/authRoutes');

const app = express();

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(session({
    secret: 'my-very-secure-secret', 
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 3600000 } // 1 hour
}));

app.use('/', authRoutes);

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
app.use((err, req, res, next) => {
    console.error("DEBUG ERROR:", err.stack);
    res.status(500).send(err.message);
});
module.exports = app;
