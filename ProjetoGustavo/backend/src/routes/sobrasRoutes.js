const express = require('express');
const router = express.Router();
const sobrasController = require('../controllers/sobrasController');

router.post('/registrar', sobrasController.registrarChapa);
router.get('/estoque', sobrasController.listarEstoque);

module.exports = router;
