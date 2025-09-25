const db = require('../db');
const UserModel = {
  create: (user, callback) => {
    const sql = `INSERT INTO users (image, name, employee_id, department, designation, type, status, project) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    db.query(sql, [
      user.image_url,
      user.name,
      user.employee_id,
      user.department,
      user.designation,
      user.type,
      user.status,
      user.project
    ], callback);
  },

  getAll: (limit, offset, callback) => {
    db.query("SELECT * FROM users LIMIT ? OFFSET ?", [limit, offset], callback);
  },

  delete: (id, callback) => {
    db.query("DELETE FROM users WHERE id = ?", [id], callback);
  }
};

module.exports = UserModel;
