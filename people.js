const express = require('express');
const peopleRouter = express.Router();

const peopleArray = [
    {
        id: 1,
        firstName: 'Robert',
        lastName: 'Simpson',
        job: 'electrician'
    },
    {
        id: 2,
        firstName: 'Ingrid',
        lastName: 'Walsh',
        job: 'international spy'
    },
    {
        id: 3,
        firstName: 'Aleister',
        lastName: 'Crowley',
        job: 'sorcerer'
    },
    {
        id: 4,
        firstName: 'George',
        lastName: 'Washington',
        job: 'president'
    },
    {
        id: 5,
        firstName: 'Maria',
        lastName: 'Frazzali',
        job: 'chemist'
    }
]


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

peopleRouter.get('/:id', (req, res, next) => {
    for (let i = 0; i < peopleArray.length; i ++) {
        if (peopleArray[i].id == req.params.id) {
            const myString = `${peopleArray[i].firstName} ${peopleArray[i].lastName}, ID: ${peopleArray[i].id}, job: ${peopleArray[i].job}`;
            res.send(myString);
        }
    }
    res.status(404).send('Person not found.');
})

peopleRouter.post('/', (req, res, next) => {
    if (req.body.id && req.body.firstName && req.body.lastName && req.body.job) {
        peopleArray.push(req.body);
        res.send(peopleArray[peopleArray.length - 1]);
        console.log(peopleArray[peopleArray.length - 1]);
    } else {
        res.status(400).send('The request is invalid.')
    }
})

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
