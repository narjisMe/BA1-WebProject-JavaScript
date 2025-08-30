const db = require('../models/db_conf');

module.exports.nbrTournament =() => {
    return db.prepare("SELECT count(tournament_id) AS nombre_de_tournoi FROM tournaments WHERE date_tournament > DATE('now');").all();
}

module.exports.nbrCourt = () => {
    return db.prepare('SELECT count(tennis_court_id) AS nombre_de_reservation FROM bookings;').all();
}

module.exports.nbrMessage = () => {
    return db.prepare("SELECT COUNT(*) AS nombre_messages_envoyes FROM messages  WHERE date_hour_message >= DATE('now','-7 days')  AND date_hour_message < DATE('now');").all();
}
