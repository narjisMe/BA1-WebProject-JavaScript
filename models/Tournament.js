const db = require('../models/db_conf');

module.exports.list = () => {
    return db.prepare("SELECT * FROM tournaments WHERE date_tournament > DATE('now') ORDER BY date_tournament ASC").all();
};

module.exports.save = (objet) => {
    const tournamentStmt = db.prepare('INSERT INTO tournaments(name, creator, date_tournament, nb_max_participants, banner_image_path) VALUES (?, ?, ?, ?, ?)');
    const tournamentInfo = tournamentStmt.run(objet.name, objet.creator, objet.dateTournament, objet.nbMaxParticipants, objet.bannerImagePath);
    console.log("tournament models save " + tournamentInfo.changes);
    return { tournamentInfo};
}

module.exports.findById = (id) => {
    const stmt = db.prepare("SELECT us.firstname || ' ' || us.surname AS name_creator, creator, tou.tournament_id, tou.banner_image_path, tou.date_tournament, tou.name,  tou.nb_max_participants  FROM tournaments tou, users us WHERE  tou.creator = us.user_id AND tou.tournament_id = ? ");
    const detail = stmt.get(id);
    console.log("test model  " +detail)
    return detail;
};


module.exports.register =(userIdParam, tournamentId) => {
    const stmt = db.prepare('INSERT INTO registrations(user_id,tournament_id) VALUES(?,?)');
    //console.log(register.user_id);
    const tournamentRegister = stmt.run(userIdParam, tournamentId);
    //console.log("s'inscrire "+ tournamentRegister );
    return { tournamentRegister}

}

module.exports.currentParticipant = (tournamentid) => {
    const stmt = db.prepare('SELECT COUNT(user_id) AS nombreP FROM registrations WHERE tournament_id = ? ')
    const currentParticipant = stmt.get(tournamentid);
    return currentParticipant;
}

module.exports.unregister=(userIdParam, tournamentId)=>{
    const stmt =  db.prepare("DELETE FROM registrations WHERE user_id = ? AND tournament_id = ?");
    const unregisterTournament = stmt.run(userIdParam,tournamentId);
    return unregisterTournament;
} 

module.exports.viewUser=(userIdParam, tournamentId) => {
    const stmt = db.prepare('SELECT user_id FROM registrations WHERE user_id = ? AND tournament_id = ? ')
    const viewUser = stmt.get(userIdParam, tournamentId);
    return viewUser;
}

