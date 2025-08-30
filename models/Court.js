const db = require('../models/db_conf');


module.exports.list = () => {
    return db.prepare("SELECT * FROM tennis_courts ORDER BY name").all();
};

module.exports.findById = (id) => {
return db.prepare("SELECT * FROM tennis_courts WHERE tennis_court_id = ?").get(id);

};

module.exports.update = (name, flooring_type, location, picture_path, tennis_court_id) => {
    const stmt = db.prepare("UPDATE tennis_courts SET name = ?, flooring_type = ?, location = ?, picture_path = ? WHERE tennis_court_id = ?");
    stmt.run(name, flooring_type, location, picture_path, tennis_court_id );
};


module.exports.save = (date, userId, courtIdParm) => {
    const stmt = db.prepare('INSERT INTO BOOKINGS (date_booking, tennis_court_id, user_id ) VALUES (?,?,?)');
    const info = stmt.run(date, courtIdParm, userId);
    return{info};

}

module.exports.bookingList =(userId) =>{
    return db.prepare('SELECT * FROM bookings b, tennis_courts t WHERE b.tennis_court_id = t.tennis_court_id AND b.user_id = ? ORDER BY date_booking; ').all(userId)
}

module.exports.nameFound = (name)=>{
    return db.prepare("SELECT name FROM tennis_courts WHERE name = ?;").get(name);
   };

   module.exports.locationFound = (location )=>{
    return db.prepare("SELECT location FROM tennis_courts WHERE location = ?;").get(location);
   };

   module.exports.delete = (date,courtIdParm) =>{
    const info = db.prepare("DELETE FROM bookings WHERE date_booking = ? AND tennis_court_id = ?;").run(date,courtIdParm);
};

