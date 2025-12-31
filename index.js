const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes/index');
const cookieParser = require('cookie-parser');
const db = require('./config/db.connect');
const app = express();
const port = 3000;

db();
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
// app.use(bodyParser.json());
app.use(cookieParser());

app.use('/api', routes);

app.listen(port, (err) => {
    if (!err) {
        console.log(`Server is running on http://localhost:${port}`);
    } else {
        console.error('Error starting server:', err);
    }
});