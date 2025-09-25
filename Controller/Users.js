
// const express = require('express');
// const db = require("../db"); 
// const router = express.Router();
// const Users = require('../model/user model');

// // Create a new product
// app.post("/users/add", (req, res) => {
//   const { name, employee_id, department, designation, project, status, type } = req.body;

//   // validation
//   if (!name || !employee_id) {
//     return res.status(400).json({ message: "Name and Employee ID required" });
//   }

//   const sql = `
//     INSERT INTO employees (name, employee_id, department, designation, project, status, type)
//     VALUES (?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(sql, [name, employee_id, department, designation, project, status, type], (err, result) => {
//     if (err) {
//       console.error("DB error:", err); // check your server console
//       return res.status(500).json({ message: "Database insert failed", error: err.sqlMessage });
//     }
//     res.status(201).json({ message: "Employee added successfully", id: result.insertId });
//   });
// });
 
// router.get("/", (req, res) => {
//   const page = parseInt(req.query.page) || 1;      // default page 1
//   const limit = parseInt(req.query.limit) || 10;   // default 10 per page
//   const offset = (page - 1) * limit;

//   // First, get total number of users
//   db.query("SELECT COUNT(*) AS total FROM users", (err, countResult) => {
//     if (err) return res.status(500).json({ error: err.message });

//     const total = countResult[0].total;

//     // Fetch users with limit and offset
//     db.query("SELECT * FROM users LIMIT ? OFFSET ?", [limit, offset], (err, results) => {
//       if (err) return res.status(500).json({ error: err.message });

//       res.json({
//         users: results,
//         total,           // total users count
//         page,            // current page
//         totalPages: Math.ceil(total / limit) // total pages
//       });
//     });
//   });
// });

// router.get('/', async (req, res) => {
//   const { page = 1, limit = 10 } = req.query;
//   const skip = (page - 1) * limit;

//   try {
//     const Users = await users.find().skip(skip).limit(Number(limit));
//     const total = await Users.countDocuments();

//     res.json({ users, total });
//   } catch (error) {
//     console.error('Error fetching users:', error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// router.delete('/:usersId', async (req, res) => {
//   try {
//     const { usersId } = req.params;
//     await Users.findByIdAndDelete(usersId);
//     res.json({ message: 'users deleted successfully' });
//   } catch (error) {
//     console.error('Error deleting users:', error);
//     res.status(500).json({ error: 'Failed to delete users' });
//   }
// });

// module.exports = router;

// const express = require("express");
// const db = require("../db"); 
// const router = express.Router();

// // ✅ Create (POST)
// router.post("/add", (req, res) => {
//   const { name, employee_id, department, designation, project, status, type } = req.body;

//   if (!name || !employee_id) {
//     return res.status(400).json({ message: "Name and Employee ID required" });
//   }

//   const sql = `
//     INSERT INTO employees (name, employee_id, department, designation, project, status, type)
//     VALUES (?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(sql, [name, employee_id, department, designation, project, status, type], (err, result) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database insert failed", error: err.sqlMessage });
//     }
//     res.status(201).json({ message: "Employee added successfully", id: result.insertId });
//   });
// });

// // ✅ Read All (GET)
// router.get("/", (req, res) => {
//   const sql = "SELECT * FROM employees";
//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database fetch failed", error: err.sqlMessage });
//     }
//     res.json(results);
//   });
// });


// // module.e// ✅ Read by ID (GET)
// router.get("/:id", (req, res) => {
//   const { id } = req.params;
//   const sql = "SELECT * FROM employees WHERE id = ?";
//   db.query(sql, [id], (err, result) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database fetch failed", error: err.sqlMessage });
//     }
//     if (result.length === 0) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     res.json(result[0]);
//   });
// });

// // ✅ Update by ID (PUT)
// router.put("/:id", (req, res) => {
//   const { id } = req.params;
//   const { name, employee_id, department, designation, project, status, type } = req.body;

//   const sql = `
//     UPDATE employees 
//     SET name = ?, employee_id = ?, department = ?, designation = ?, project = ?, status = ?, type = ?
//     WHERE id = ?
//   `;

//   db.query(sql, [name, employee_id, department, designation, project, status, type, id], (err, result) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database update failed", error: err.sqlMessage });
//     }
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     res.json({ message: "Employee updated successfully" });
//   });
// });

// // ✅ Delete by ID (DELETE)
// router.delete("/:id", (req, res) => {
//   const { id } = req.params;
//   const sql = "DELETE FROM employees WHERE id = ?";
//   db.query(sql, [id], (err, result) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database delete failed", error: err.sqlMessage });
//     }
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     res.json({ message: "Employee deleted successfully" });
//   });
// });

// module.exports = router;

// const express = require("express");
// const db = require("../db"); 
// const router = express.Router();

// // ✅ Create (POST)
// router.post("/add", (req, res) => {
//   // Ensure req.body exists
//   if (!req.body) {
//     return res.status(400).json({ message: "Request body is missing" });
//   }

//   // Destructure values safely
//   const {
//     name = null,
//     employee_id = null,
//     department = null,
//     destination = null,
//     project = null,
//     status = null,
//     type = null
//   } = req.body;

//   // Required fields check
//   if (!name || !employee_id) {
//     return res.status(400).json({ message: "Name and Employee ID required" });
//   }

//   // SQL: Ensure your table `users` has all these columns with correct types
//   const sql = `
//     INSERT INTO users (name, employee_id, department, destination, project, status, type)
//     VALUES (?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [name, employee_id, department, destination, project, status, type],
//     (err, result) => {
//       if (err) {
//         console.error("DB error:", err); // Detailed console log
//         return res.status(500).json({
//           message: "Database insert failed",
//           error: err.sqlMessage
//         });
//       }
//       res.status(201).json({
//         message: "Employee added successfully",
//         id: result.insertId
//       });
//     }
//   );
// });


// // ✅ Read All (GET)
// router.get("/", (req, res) => {
//   const sql = "SELECT * FROM users";
//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database fetch failed", error: err.sqlMessage });
//     }
//     res.json(results);
//   });
// });

// // ✅ Read by ID (GET)
// router.get("/:id", (req, res) => {
//   const { id } = req.params;
//   const sql = "SELECT * FROM users WHERE id = ?";
//   db.query(sql, [id], (err, result) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database fetch failed", error: err.sqlMessage });
//     }
//     if (result.length === 0) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     res.json(result[0]);
//   });
// });

// // ✅ Update by ID (PUT)
// router.put("/:id", (req, res) => {
//   const { id } = req.params;
//   const { name, employee_id, department, destination, project, status, type } = req.body;

//   const sql = `
//     UPDATE users 
//     SET name = ?, employee_id = ?, department = ?, destination = ?, project = ?, status = ?, type = ?
//     WHERE id = ?
//   `;

//   db.query(sql, [name, employee_id, department, destination, project, status, type, id], (err, result) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database update failed", error: err.sqlMessage });
//     }
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     res.json({ message: "Employee updated successfully" });
//   });
// });

// // ✅ Delete by ID (DELETE)
// router.delete("/:id", (req, res) => {
//   const { id } = req.params;
//   const sql = "DELETE FROM users WHERE id = ?";
//   db.query(sql, [id], (err, result) => {
//     if (err) {
//       console.error("DB error:", err);
//       return res.status(500).json({ message: "Database delete failed", error: err.sqlMessage });
//     }
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     res.json({ message: "Employee deleted successfully" });
//   });
// });

// module.exports = router;
// const express = require("express");
// const db = require("../db"); // Your MySQL connection
// const router = express.Router();

// /** ========================
//  *   CREATE (POST)
//  *  ======================== */
// router.post("/add", (req, res) => {
//   // Validate body
//   if (!req.body) {
//     return res.status(400).json({ message: "Request body missing" });
//   }

//   const {
//     image_url = null,
//     name = null,
//     employee_id = null,
//     department = null,
//     designation = null,
//     project = null,
//     status = null,
//     type = null
//   } = req.body;

//   // Required fields check
//   if (!name || !employee_id) {
//     return res.status(400).json({ message: "Name and Employee ID required" });
//   }

//   const sql = `
//     INSERT INTO users (image_url, name, employee_id, department, designation, project, status, type)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [image_url, name, employee_id, department, designation, project, status, type],
//     (err, result) => {
//       if (err) {
//         console.error("DB insert error:", err);
//         return res.status(500).json({
//           message: "Database insert failed",
//           error: err.sqlMessage
//         });
//       }
//       res.status(201).json({
//         message: "Employee added successfully",
//         id: result.insertId
//       });
//     }
//   );
// });

// /** ========================
//  *   READ ALL
//  *  ======================== */
// router.get("/", (req, res) => {
//   const sql = "SELECT * FROM users";
//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error("DB fetch error:", err);
//       return res.status(500).json({ message: "Database fetch failed", error: err.sqlMessage });
//     }
//     res.json(results);
//   });
// });

// /** ========================
//  *   READ BY ID
//  *  ======================== */
// router.get("/:id", (req, res) => {
//   const { id } = req.params;
//   const sql = "SELECT * FROM users WHERE id = ?";
//   db.query(sql, [id], (err, result) => {
//     if (err) {
//       console.error("DB fetch error:", err);
//       return res.status(500).json({ message: "Database fetch failed", error: err.sqlMessage });
//     }
//     if (result.length === 0) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     res.json(result[0]);
//   });
// });

// /** ========================
//  *   UPDATE BY ID (PUT)
//  *  ======================== */
// router.put("/:id", (req, res) => {
//   const { id } = req.params;
//   const {
//     image_url,
//     name,
//     employee_id,
//     department,
//     designation,
//     project,
//     status,
//     type
//   } = req.body;

//   const sql = `
//     UPDATE users
//     SET image_url = ?, name = ?, employee_id = ?, department = ?, designation = ?, project = ?, status = ?, type = ?
//     WHERE id = ?
//   `;

//   db.query(
//     sql,
//     [image_url, name, employee_id, department, designation, project, status, type, id],
//     (err, result) => {
//       if (err) {
//         console.error("DB update error:", err);
//         return res.status(500).json({ message: "Database update failed", error: err.sqlMessage });
//       }
//       if (result.affectedRows === 0) {
//         return res.status(404).json({ message: "Employee not found" });
//       }
//       res.json({ message: "Employee updated successfully" });
//     }
//   );
// });

// /** ========================
//  *   DELETE BY ID
//  *  ======================== */
// router.delete("/:id", (req, res) => {
//   const { id } = req.params;
//   const sql = "DELETE FROM users WHERE id = ?";
//   db.query(sql, [id], (err, result) => {
//     if (err) {
//       console.error("DB delete error:", err);
//       return res.status(500).json({ message: "Database delete failed", error: err.sqlMessage });
//     }
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     res.json({ message: "Employee deleted successfully" });
//   });
// });

// module.exports = router;
const express = require("express");
const db = require("../db"); // MySQL connection
const router = express.Router();

// CREATE Employee
router.post("/add", (req, res) => {
  const { name, employee_id, department, designation, project, status, type, image_url } = req.body;

  if (!name || !employee_id) {
    return res.status(400).json({ message: "Name and Employee ID are required" });
  }

  const sql = `
    INSERT INTO users (name, employee_id, department, designation, project, status, type, image_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.query(sql, [name, employee_id, department, designation, project, status, type, image_url], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database insert failed", error: err.sqlMessage });
    }
    res.status(201).json({ message: "Employee added successfully", id: result.insertId });
  });
});

// READ all employees
router.get("/", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).json({ message: "Database fetch failed", error: err.sqlMessage });
    res.json(results);
  });
});

// READ by ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM users WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Database fetch failed", error: err.sqlMessage });
    if (result.length === 0) return res.status(404).json({ message: "Employee not found" });
    res.json(result[0]);
  });
});

// UPDATE by ID
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, employee_id, department, designation, project, status, type, image_url } = req.body;

  const sql = `
    UPDATE users
    SET name = ?, employee_id = ?, department = ?, designation = ?, project = ?, status = ?, type = ?, image_url = ?
    WHERE id = ?
  `;
  db.query(sql, [name, employee_id, department, designation, project, status, type, image_url, id], (err, result) => {
    if (err) return res.status(500).json({ message: "Database update failed", error: err.sqlMessage });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee updated successfully" });
  });
});

// DELETE by ID
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM users WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Database delete failed", error: err.sqlMessage });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted successfully" });
  });
});

module.exports = router;

