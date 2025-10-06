const express = require('express');
const peopleRouter = express.Router();

const { peopleArray } = require('./data.js');

// takes a query string and searches by id or first name:
peopleRouter.get('/search', (req, res, next) => {
    const peopleQuery = req.query.q;  // the query string has to be '?q=...'
    for (let i = 0; i < peopleArray.length; i ++) {
        if (peopleArray[i].id == peopleQuery) {
            res.send(`Person with ID ${peopleQuery} is ${peopleArray[i].firstName} ${peopleArray[i].lastName}. Their job is ${peopleArray[i].job}.`);
        } else if (peopleArray[i].firstName == peopleQuery) {
            res.send(`Person is ${peopleArray[i].firstName} ${peopleArray[i].lastName}. Their ID is ${peopleArray[i].id} and their job is ${peopleArray[i].job}.`)
        }
    }
    res.status(404).send('Sorry, no such person found in database.')
})

peopleRouter.get('/', (req, res, next) => {
    res.send(peopleArray);
})

// returns person by id:
peopleRouter.get('/:id', (req, res, next) => {
    for (let i = 0; i < peopleArray.length; i ++) {
        if (peopleArray[i].id == req.params.id) {
            const myString = `${peopleArray[i].firstName} ${peopleArray[i].lastName}, ID: ${peopleArray[i].id}, job: ${peopleArray[i].job}`;
            res.send(myString);
        }
    }
    res.status(404).send('Person not found.');
})

// posts new person with id, firstName, lastName, and job:
peopleRouter.post('/', (req, res, next) => {
    // create new id:
    const newId = peopleArray.length + 1;
    req.body.id = newId;
    if (req.body.id && req.body.firstName && req.body.lastName && req.body.job) {
        peopleArray.push(req.body);
        res.send(peopleArray[peopleArray.length - 1]);
        console.log(peopleArray[peopleArray.length - 1]);
    } else {
        res.status(400).send('The request is invalid.')
    }
})

// updates peopleArray by id:
peopleRouter.put('/:id', (req, res, next) => {
    const personUpdate = req.params.id;
    for (i = 0; i < peopleArray.length; i ++) {
        if (peopleArray[i].id == personUpdate) {
            peopleArray[i] = req.body;
            console.log(peopleArray[i]);
            res.send(peopleArray[i]);
        }
    }
    res.status(404).send('Person with that ID not found.');
})

// deletes a person from peopleArray by id:
peopleRouter.delete('/:id', (req, res, next) => {
    const personDelete = req.params.id;
    for (i = 0; i < peopleArray.length; i ++) {
        if (peopleArray[i].id == personDelete) {
            console.log(`will delete at index ${i}`);
            peopleArray.splice(i, 1);
            console.log(peopleArray);
            res.send('Person deleted.');
        }
    }
    res.status(404).send('Person with that ID not found.');
})

module.exports = peopleRouter
