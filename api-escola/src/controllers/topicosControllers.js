const topicosModels = require('../models/topicosModels');

const topicosControllers = {

    async listarTodos(req, res) {
        try {
            const topicos = await topicosModels.listarTodos();
            res.json(topicos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async listarPorId(req, res) {
        try {
            const { id } = req.params;
            const topico = await topicosModels.listarPorId(id);
            if (!topico) {
                return res.status(404).json({ error: 'Tópico não encontrado' });
            }
            res.json(topico);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },


    async criar(req, res) {
        try {
            const novoTopico = await topicosModels.criar(req.body);
            res.status(201).json(novoTopico);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // PUT Atualizar
    async atualizar(req, res) {
        try {
            const { id } = req.params;
            const topicoAtualizado = await topicosModels.atualizar(id, req.body);
            if (!topicoAtualizado) {
                return res.status(404).json({ error: 'Tópico não encontrado' });
            }
            res.json(topicoAtualizado);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // DELETE
    async deletar(req, res) {
        try {
            const { id } = req.params;
            const topicoDeletado = await topicosModels.deletar(id);
            if (!topicoDeletado) {
                return res.status(404).json({ error: 'Tópico não encontrado' });
            }
            res.json({ message: 'Tópico deletado com sucesso', topico: topicoDeletado });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = topicosControllers;