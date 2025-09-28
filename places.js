const express = require('express');
const placesRouter = express.Router();

const placesArray = [
    {
        name: 'Aurora Cafe',
        location: 'Oslo, Norway',
        type: 'cafe'
    },
    {
        name: 'Jeff\'s house',
        location: 'Albuquerque, NM',
        type: 'residence'
    },
    {
        name: 'Vlad\'s Shipping',
        location: 'Salt Lake City, UT',
        type: 'front for the Russian mafia'
    },
    {
        name: 'University Laboratory',
        location: 'State U, USA',
        type: 'laboratory'
    },
    {
        name: 'World Bank HQ',
        location: 'London',
        type: 'financial institution'
    }
]

placesRouter.get('/search', (req, res, next) => {
    const placesQuery = req.query.q;
    for (i = 0; i < placesArray.length; i ++) {
        if (placesArray[i].name === placesQuery) {
            res.send(`${placesArray[i].name} is a ${placesArray[i].type} located at ${placesArray[i].location}.`)
        } else if (placesArray[i].type === placesQuery) {
            res.send(`You can find this kind of place at ${placesArray[i].location}. It is called ${placesArray[i].name}.`)
        }
    }
    res.status(404).send('No such place in the database.')
})

placesRouter.get('/', (req, res, next) => {
    res.send(placesArray);
})

placesRouter.post('/', (req, res, next) => {
    if (req.body.name && req.body.location && req.body.type) {
        placesArray.push(req.body);
        res.send(placesArray[placesArray.length - 1]);
        console.log(placesArray[placesArray.length - 1]);
    } else {
        res.status(400).send('The request is invalid.')
    }
})

placesRouter.put('/names/:name', (req, res, next) => {
    const placeNameUpdate = req.params.name;
    console.log(placeNameUpdate)
    for (i = 0; i < placesArray.length; i ++) {
        if (placesArray[i].name == placeNameUpdate) {
            placesArray[i] = req.body;
            res.send(placesArray[i]);
        }
    }
    res.status(404).send('No such name in the database.')
})

placesRouter.put('/types/:type', (req, res, next) => {
    const placeTypeUpdate = req.params.type;
    console.log(placeTypeUpdate)
    for (i = 0; i < placesArray.length; i ++) {
        if (placesArray[i].type == placeTypeUpdate) {
            placesArray[i] = req.body;
            res.send(placesArray[i]);
        }
    }
    res.status(404).send('No such type in the database.')
})

placesRouter.delete('/:name', (req, res, next) => {
    const placeNameDelete = req.params.name;
    for (i = 0; i < placesArray.length; i ++) {
        if (placesArray[i].name == placeNameDelete) {
            placesArray.splice(i, 1);
            console.log(placesArray);
            res.send('Place deleted.')
        }
    }
    res.status(404).send('No such place in the database.');
})

module.exports = placesRouter;