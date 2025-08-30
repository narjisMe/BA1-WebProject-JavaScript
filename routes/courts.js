const express = require('express');
const router = express.Router();
const Court = require('../models/Court.js');

router.get('/', (req, res) => {
    const courtsList = Court.list();
    res.render('courts/index.hbs', { courtsList });
});

router.get('/details', (req, res) => {
    let today = new Date();
    let tomorrow = new Date(today);

    let endDate = new Date(today);

    tomorrow.setDate(tomorrow.getDate() + 1);
    let todayString = tomorrow.toISOString().split('T')[0];
    endDate.setDate(endDate.getDate() + 7);
    let endDateString = endDate.toISOString().split('T')[0];

    const courtId = req.query.id;
    const courtFound = Court.findById(courtId);



    res.render('courts/details.hbs', { court: courtFound, todayString: todayString, endDateString: endDateString })
});

router.get('/update', (req, res) => {
    const court = Court.findById(req.query.id);
    const errors = req.session.error;
    req.session.error = null;
    res.render('courts/update.hbs', { court, errors });
})

router.post('/update', (req, res) => {

    let errors = [];

    const nameIsExist = Court.nameFound(req.body.name);
    const locationIsExist = Court.locationFound(req.body.location);

    console.log(locationIsExist);

    if (nameIsExist || locationIsExist) {
        errors.push("Le nom  ou le lieu est déja pris");
        console.log(errors)
    }


    if (errors.length === 0) {

        Court.update(
            req.body.name,
            req.body.flooring_type,
            req.body.location,
            req.body.picture_path,
            req.body.tennis_court_id

        );
        res.redirect('/courts/details?id=' + req.body.tennis_court_id);

    } else {
        req.session.error = errors;
        res.redirect('/courts/update');
    }
});


router.post('/book', (req, res) => {
    const date = req.body.date;
    console.log(req.body)
    const userId = req.session.user.user_id;
    const courtIdParm = req.body.courtIdParm;//on les recupere dans le name du hbs 

    console.log("je reserve une date", date, courtIdParm, userId)
    Court.save(date, userId, courtIdParm);
    res.redirect('/courts/bookings')
});





router.get('/bookings', (req, res) => {
    const userId = req.session.user.user_id;
    const bookingTable = Court.bookingList(userId);
    const courtNameParm = req.query.name;
    const nameFound = Court.nameFound(courtNameParm);




    res.render('courts/bookings.hbs', { booking: bookingTable, nameFound })
});

router.post('/unbook', (req, res, next) => {
    const date = req.body.date;
    const courtIdParm = req.body.courtIdParm;
    Court.delete(date, courtIdParm);
    res.render('courts/bookings.hbs');
    res.redirect('/courts/bookings')

});

module.exports = router;