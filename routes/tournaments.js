const express = require('express');
const router = express.Router();
const Tournament = require('../models/Tournament.js');
const { name } = require('../models/db_conf.js');
const multer = require('multer');
const session = require('express-session');


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/images')
    },
    filename: function (req, file, cb) {
        const date = new Date();
        const uniquePrefix = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate() + '-' + date.getHours() + '-' + date.getMinutes() + '-' + date.getSeconds();
    
        cb(null, uniquePrefix + '-' + file.originalname)
    }
})

const upload = multer({ storage : storage })


router.get('/', function (req, res, next) {
    const tournamentList = Tournament.list();
    res.render('tournaments/index.hbs', { tournamentList });
});


router.post('/add', upload.single('image_tournament'), function (req, res) {
    console.log("voici mon body" + JSON.stringify(req.body, req.file));
  
    Tournament.save({
        name: req.body.name,
        dateTournament: req.body.date_tournament,
        nbMaxParticipants: req.body.nb_max_participants,
        bannerImagePath: '/images/' + req.file.filename,
        creator: req.session.user.user_id
       
     }); 
    res.redirect('/tournaments');
});


router.get('/creation', function (req, res, next) {
    let today = new Date();
    let tomorrow = new Date(today);
  
    tomorrow.setDate(tomorrow.getDate() +1);
    let todayString = tomorrow.toISOString().split('T')[0];
  
    res.render('tournaments/creation.hbs', { todayString : todayString });
});

router.post('/register', (req, res) => { 
   const tournamentId = req.body.tournament_id;
    const userIdParam = req.session.user.user_id;
  
    Tournament.register(userIdParam,tournamentId )

    res.redirect('/tournaments/details?id='+ tournamentId);
});


 /*
    const tournamentParam = req.body.tournament_id;
    const register = req.session.user.user_id;
*/
router.post('/unregister', (req, res) => { 
    const tournamentId = req.body.tournament_id;
    const userIdParam = req.session.user.user_id;
  
    Tournament.unregister(userIdParam,tournamentId )
    res.redirect('/tournaments/details?id='+tournamentId);
});

router.get('/details', (req, res) =>{

   
    const tournamentIdParam = req.query.id;
    const currentParticipant = Tournament.currentParticipant(tournamentIdParam);
    console.log('participant ' + currentParticipant.nombreP);
    const tournamentFound = Tournament.findById(tournamentIdParam);
    console.log(tournamentFound);
    const nb_max_participants = tournamentFound.nb_max_participants;

    let conditionsTour = false;
    let unregister = false;
    


   console.log(currentParticipant);
   console.log(nb_max_participants);
   
   
    if(req.session.user){
        const userIdParam = req.session.user.user_id ;
        const unregisterBonton = Tournament.viewUser(userIdParam, tournamentIdParam);
        if(unregisterBonton === undefined ){
            console.log(unregisterBonton);
            unregister = false;
            }else{
                unregister = true;
                }
                if (nb_max_participants > currentParticipant.nombreP ){
                 conditionsTour = true;
                }
                 if(nb_max_participants > currentParticipant.nombreP && unregisterBonton !== undefined){
                    unregister = true ; 
                    conditionsTour = false;
                 }
        
    }
    console.log(conditionsTour);
   if(!tournamentFound) {
        res.render('error.hbs', {message : "Le tournoi n'existe pas "})
   }else{

    res.render('tournaments/details.hbs', {tournament : tournamentFound, currentParticipant, conditionsTour, unregister}) ;
}
});

 



module.exports = router;


