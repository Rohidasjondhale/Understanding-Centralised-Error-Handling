const express = require('express');
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  AddUser
} = require('../controllers/userController');   

router.get('/', getAllUsers);

router.post('/', AddUser);

router.get('/:id', getUserById);

module.exports = router;