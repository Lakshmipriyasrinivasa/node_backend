// const express = require('express');
// const mysql = require("mysql2");
// const router = express.Router();
// const Users = require('../model/user model');

// // Create a new product
// router.post('/add', async (req, res) => {
//     try {
//       const users = new Users ({
//           image:req.body.image,
//           name:req.body.name,
//           employee_id:req.body.employee_id,
//           department:req.body.department,
//           Destination:req.body.destination,
//           type: req.body.type,
//           status: req.body.status,
//           project:req.body.project
//       });
//       await users.save();
//       res.status(201).json(users);
//     } catch (error) {
//       res.status(400).json({ message: error.message });
//     }
//   });

 
//  router.get('/', async (req, res) => {
//   const { categoryId, page = 1, limit = 15 } = req.query;
//   const skip = (page - 1) * limit;



//   try {
      
//     //   const query = categoryId ? { category: new mongoose.Types.ObjectId(categoryId) } : {};
//       const users = await Users.find(query).skip(skip).limit(Number(limit));
//       const total = await Users.countDocuments(query);

//       res.json({ users, total });  
//   } catch (error) {
//       console.error("Error fetching users:", error); 
//       res.status(500).json({ error: 'Something went wrong' });
//   }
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

const express = require('express');
const db = require("../db"); 
const router = express.Router();
const Users = require('../model/user model');

// Create a new product
app.post("/users/add", (req, res) => {
  const { name, employee_id, department, designation, project, status, type } = req.body;

  // validation
  if (!name || !employee_id) {
    return res.status(400).json({ message: "Name and Employee ID required" });
  }

  const sql = `
    INSERT INTO employees (name, employee_id, department, designation, project, status, type)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, employee_id, department, designation, project, status, type], (err, result) => {
    if (err) {
      console.error("DB error:", err); // check your server console
      return res.status(500).json({ message: "Database insert failed", error: err.sqlMessage });
    }
    res.status(201).json({ message: "Employee added successfully", id: result.insertId });
  });
});
 
router.get("/", (req, res) => {
  const page = parseInt(req.query.page) || 1;      // default page 1
  const limit = parseInt(req.query.limit) || 10;   // default 10 per page
  const offset = (page - 1) * limit;

  // First, get total number of users
  db.query("SELECT COUNT(*) AS total FROM users", (err, countResult) => {
    if (err) return res.status(500).json({ error: err.message });

    const total = countResult[0].total;

    // Fetch users with limit and offset
    db.query("SELECT * FROM users LIMIT ? OFFSET ?", [limit, offset], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      res.json({
        users: results,
        total,           // total users count
        page,            // current page
        totalPages: Math.ceil(total / limit) // total pages
      });
    });
  });
});

router.get('/', async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;

  try {
    const Users = await users.find().skip(skip).limit(Number(limit));
    const total = await Users.countDocuments();

    res.json({ users, total });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

router.delete('/:usersId', async (req, res) => {
  try {
    const { usersId } = req.params;
    await Users.findByIdAndDelete(usersId);
    res.json({ message: 'users deleted successfully' });
  } catch (error) {
    console.error('Error deleting users:', error);
    res.status(500).json({ error: 'Failed to delete users' });
  }
});


module.exports = router;