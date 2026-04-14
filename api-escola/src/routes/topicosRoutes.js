const express = require('express');
const router = express.Router();
const topicosControllers = require('../controllers/topicosControllers');


router.get('/', topicosControllers.listarTodos);
router.get('/:id', topicosControllers.listarPorId);
router.post('/', topicosControllers.criar);
router.put('/:id', topicosControllers.atualizar);
router.delete('/:id', topicosControllers.deletar);

module.exports = router;