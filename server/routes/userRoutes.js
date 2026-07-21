const express = require('express');
const { listUsers, createUser, toggleEtat } = require('../controllers/userController');
const router = express.Router();

router.get('/', listUsers);
router.post('/', createUser);
router.post('/:id/toggle', (req, res) => require('../controllers/userController').toggleEstado(req, res));

module.exports = router;
