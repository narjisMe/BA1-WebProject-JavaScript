const express = require('express');
const router = express.Router();
const Index = require('../models/Index.js');

router.get('/', (req, res) => {
    const nbrTournament = Index.nbrTournament();
    const nbrCourt = Index.nbrCourt();
    const nbrMessage = Index.nbrMessage();
    res.render('index.hbs', {nbrTournament, nbrCourt, nbrMessage});
});



module.exports = router;