const express = require('express');
const router = express.Router();
const despachosController = require('../controllers/despachosController');

router.post('/novo', despachosController.criarDespacho);
router.get('/', despachosController.listarDespachos);

module.exports = router;
