const db = require('../models/db_conf.js');

module.exports = {
    // voir messages sans reponses

    getUnansweredMessages: function(coachId) {
        return db.prepare(`
            SELECT m.*, u.firstname AS sender_firstname, u.surname AS sender_surname
            FROM messages m
            INNER JOIN users u ON m.sender_id = u.user_id
            WHERE m.receiver_id = ? AND m.response_text IS NULL 
            ORDER BY m.date_hour_message DESC
        `).all(coachId);
    },

    // Enregistrer la réponse 

    replyToMessage: function(messageId, replyText) {
    db.prepare(`
        UPDATE messages 
        SET response_text = ? 
        WHERE message_id = ?
    `).run(messageId, replyText); }
    
    ,saveCoachResponse: function(messageId, responseText) {
    return db.prepare(`
        UPDATE messages 
        SET response_text = ? 
        WHERE message_id = ?
    `).run(responseText, messageId); }



    // messages envoyer par l'utilisateur 
    
    ,getSentMessages: function(userId) {
        return db.prepare(`
            SELECT m.*, u.firstname AS receiver_firstname, u.surname AS receiver_surname
            FROM messages m
            INNER JOIN users u ON m.receiver_id = u.user_id
            WHERE m.sender_id = ? 
            ORDER BY m.date_hour_message DESC
        `).all(userId);
    },

    // messages reponses des coachs
    getReceivedMessages: function(userId) {
        return db.prepare(`
            SELECT m.*, u.firstname AS sender_firstname, u.surname AS sender_surname
            FROM messages m
            INNER JOIN users u ON m.sender_id = u.user_id
            WHERE m.receiver_id = ? AND m.response_text IS NOT NULL
            ORDER BY m.date_hour_message DESC
        `).all(userId);
    }


};
