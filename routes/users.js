const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const validator = require('validator')

const User = require('../models/User.js');


router.get('/login', (req, res) => {
    res.render('users/login.hbs', { error: req.session.error });
    req.session.error = null;
});

router.post('/login', (req, res) => {
    const user = User.login(req.body.email, req.body.password);
    if (user) {
        req.session.user = user;
        req.session.coach = (user.status == "coach");
        console.log('coach = ' +req.session.coach);
        res.redirect('/');
    } else {
        req.session.error = 'Invalid email or password';
        res.redirect('/users/login');
    }
});

router.get('/create', (req, res) => {
    res.render('users/create.hbs', {errors : req.session.errors});
});

router.post('/create', (req, res) => {
    let errors= [];
    if(!validator.isStrongPassword(req.body.password, { minLength : 8, minLowercase: 1, minUppercase: 1, minNumbers: 1})){
        errors.push("Pour que le mot de passe soit valide il faut : 8 caractères minimum, une lettre minuscule, une lettre majuscule et un chiffre afin que celà fonctionne !");
    }
    if (req.body.password != req.body.passwordConfirmation) {
        errors.push("Le mots de passe ne correspondent pas au mot de passe de confirmation.");
    }

    if (!req.body.email.endsWith('vinci.be'|| 'student.vinci.be' || 'coach.vinci')){
        errors.push("L'adresse mail doit se terminer par vinci.be ou student.vinci.be ou coach.vinci ");
    }

    if (User.find(req.body.email)) {
        errors.push("l'adresse email est déjà existante");
    }

    if (errors.length == 0) {
        User.create(req.body.firstname, req.body.surname, req.body.email, req.body.password);
        req.session.connected = true;
        res.redirect("/users/login");
    } else {
        req.session.errors = errors;
        res.redirect('/users/create');
    }
});


router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});


module.exports = router;