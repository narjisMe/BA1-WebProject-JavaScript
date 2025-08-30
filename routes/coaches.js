const express = require('express');
const router = express.Router();
const multer = require('multer');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/images');
    },
    filename: function (req, file, cb) {
        const date = new Date();
        const uniquePrefix = date.getFullYear() + '-' + (date.getMonth() + 1) + 
        '-' + date.getDate() + '-' + date.getHours() + '-' + date.getMinutes() + 
        '-' + date.getSeconds();
        cb(null, uniquePrefix + '-' + file.originalname);
    }
})
const upload = multer({ storage: storage });



const Coach = require('../models/Coach.js');

// afficher liste

router.get('/', function(req, res, next) {
    const users = Coach.list();
    res.render('coaches', { users });
});

// afficher details

router.get('/details', function(req, res) {
    const coachId = req.query.user_id;
    
    
    let isCurrentCoach = false;
    if(req.session.user != undefined){
        if(req.session.user.user_id == coachId){
        isCurrentCoach = true;
    }
    }

    
    
    const coach = Coach.getCoachById(coachId);
    
    res.render('coaches/details', { coach,  isCurrentCoach });
});

// afficher formulaire de mise à jour bio
router.get('/updateBio', (req, res) => {
    
    


    const coachId = req.session.user.user_id;
    const coach = Coach.getCoachById(coachId);
    const users = Coach.list();


    console.log("////////////////////////////////////////////////////////////");
    console.log(req.session.coach == false);

    if(req.session.coach == false){
        res.render('coaches/index.hbs',{ users })
    }

    //if (coach && coach.user_id === coachId) {
    //    res.render('coaches/update.hbs', { coach });
    //} else {
    //    res.redirect('/coaches'); // Rediriger s'il y a une tentative d'accès non autorisée
    //}
    
    res.render('coaches/update.hbs', { coach });
});

// Mettre à jour la bio du coach
router.post('/updateBio',upload.single('profilePicture'), (req, res) => {
    

    const coachId = req.session.user.user_id;
    const newBiography = req.body.biography;
    let newPath;
    console.log(req.file);
    
    console.log( req.file == undefined);

    if ( req.file == undefined) {
        newPath = Coach.getCoachById(coachId).picture_path;
        console.log(newPath+"AAA");
        
    }

    else{
        
        newPath = '/images/' + req.file.filename ; 
        console.log(newPath+"BBB");

        }
        
        Coach.updateCoachBio(coachId, newBiography, newPath);
    res.redirect('/coaches/details?user_id=' + req.session.user.user_id);
});

// envoyer un message au coach
router.post('/send', function(req, res) {
    
    if (!req.session || !req.session.user || req.session.coach) {
        res.redirect('/'); 
        return;
    }

    const senderId = req.body.senderId;
    const receiverId = req.body.receiverId;
    const messageText = req.body.messageText;
    console.log(senderId)
    console.log(receiverId)
    console.log(messageText)


    // Enregistrer le message 
    Coach.sendMessage(senderId, receiverId, messageText);
    
    res.redirect('/messages'); 
});


module.exports = router;