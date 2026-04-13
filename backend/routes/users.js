const express = require('express');
const { getUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');
const { auth, admin } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, admin, getUsers);
router.get('/:id', auth, getUser);
router.put('/:id', auth, updateUser);
router.delete('/:id', auth, admin, deleteUser);

module.exports = router;