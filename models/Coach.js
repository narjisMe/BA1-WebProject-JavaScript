const db = require('../models/db_conf');


module.exports = {
    // Liste des coaches
    list: function() {
        return db.prepare("SELECT user_id, firstname, surname, email FROM users WHERE status = 'coach' ORDER BY surname").all();
    },

    // recuperer les infos 
    getCoachById: function(coachId) {
        return db.prepare("SELECT *, picture_path FROM users WHERE user_id = ? AND status = 'coach'").get(coachId);
        
    },

    // Mettre à jour la bio du coach
    

    // Enregistrer un nouveau message 

    sendMessage: function(senderId, receiverId, messageText) {
        if (senderId && receiverId && messageText) {
            db.prepare(`
                INSERT INTO messages (sender_id, receiver_id, message_text, date_hour_message) 
                VALUES (?, ?, ?, CURRENT_TIMESTAMP)
            `).run(senderId, receiverId, messageText); // Exécutez la requête SQL pour insérer le message
        } else {
            console.error("Erreur : senderId, receiverId ou messageText est nul.");
        }
    }
    


    // Mettre à jour la bio et la photo du coach
    ,updateCoachBio: function(coachId, newBiography, filename) {
        return db.prepare("UPDATE users SET picture_path = ?, biography=? WHERE user_id = ?").run(filename ,newBiography, coachId);
    }
};

