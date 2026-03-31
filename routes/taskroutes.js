const express = require('express');
const router = express.Router();

// Controllers
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require('../controllers/taskcontroller');


const protect = require('../middleware/authmiddleware');




router.post('/', protect, createTask);

router.get('/', protect, getTasks);

router.put('/:id', protect, updateTask);

router.delete('/:id', protect, deleteTask);


module.exports = router;