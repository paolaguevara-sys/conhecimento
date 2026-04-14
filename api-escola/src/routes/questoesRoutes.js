const express = require('express');
const router = express.Router();
const questoesControllers = require('../controllers/questoesControllers');

router.get('/', questoesControllers.listarTodos);
router.get('/:id', questoesControllers.listarPorId);
router.post('/', questoesControllers.criar);
router.put('/:id', questoesControllers.atualizar);
router.delete('/:id', questoesControllers.deletar);

router.get('/topico/:topid', questoesControllers.listarPorTopico);
router.get('/topico/:topid/simples', questoesControllers.listarEnunciadoResposta);
router.get('/view/completa', questoesControllers.listarComTopico);

module.exports = router;