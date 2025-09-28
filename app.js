const express = require('express');
const app = express();
const cors = require('cors');
const peopleRouter = require('./people.js');
const placesRouter = require('./places.js');

app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use(express.json()); // middleware that lets the server take in the request body as json
app.use('/people', peopleRouter);
app.use('/places', placesRouter);

app.get('/', (req, res, next) => {
    res.send('This works');
})

module.exports = { app };
