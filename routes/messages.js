const express = require('express');
const router = express.Router();
const Message = require('../models/Message.js');
const Coach = require('../models/Coach.js');


// voir les messages selon chcun
router.get('/', function(req, res, next) {
    
    if (!req.session || !req.session.user) {
        res.redirect('/coaches'); 
        return;
    }

    // Si coach voir messages non lus 
    if (req.session.coach) {
        const coachId = req.session.user.user_id;
        const messages = Message.getUnansweredMessages(coachId);
        res.render('coaches/messages.hbs', { messages });
    } else { 
        const userId = req.session.user.user_id;
        const messagesSent = Message.getSentMessages(userId);
        
        const messagesReceived = Message.getReceivedMessages(userId);
        
        res.render('coaches/messages.hbs', { messagesSent, messagesReceived});
    }
});



// envoyer une réponse à un message
router.post('/reply', function(req, res) {
    const messageId = req.body.messageId;
    const replyText = req.body.replyText;
   
    if (req.session && req.session.coach) {
        Message.replyToMessage(messageId, replyText);
    }
    
    Message.saveCoachResponse(messageId, replyText);

    res.redirect('/messages');
});

module.exports = router;
