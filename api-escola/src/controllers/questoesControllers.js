const questoesModels = require('../models/questoesModels');

const questoesControllers = {

    async listarTodos(req, res) {
        try {
            const questoes = await questoesModels.listarTodos();
            res.json(questoes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async listarPorId(req, res) {
        try {
            const { id } = req.params;
            const questao = await questoesModels.listarPorId(id);
            if (!questao) {
                return res.status(404).json({ error: 'Questão não encontrada' });
            }
            res.json(questao);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async criar(req, res) {
        try {
            const novaQuestao = await questoesModels.criar(req.body);
            res.status(201).json(novaQuestao);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async atualizar(req, res) {
        try {
            const { id } = req.params;
            const questaoAtualizada = await questoesModels.atualizar(id, req.body);
            if (!questaoAtualizada) {
                return res.status(404).json({ error: 'Questão não encontrada' });
            }
            res.json(questaoAtualizada);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async deletar(req, res) {
        try {
            const { id } = req.params;
            const questaoDeletada = await questoesModels.deletar(id);
            if (!questaoDeletada) {
                return res.status(404).json({ error: 'Questão não encontrada' });
            }
            res.json({ message: 'Questão deletada com sucesso', questao: questaoDeletada });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async listarPorTopico(req, res) {
        try {
            const { topid } = req.params;
            const questoes = await questoesModels.listarPorTopico(topid);
            res.json(questoes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },


    async listarEnunciadoResposta(req, res) {
        try {
            const { topid } = req.params;
            const questoes = await questoesModels.listarEnunciadoResposta(topid);
            res.json(questoes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // VIEW: Todas questões com nome do tópico
    async listarComTopico(req, res) {
        try {
            const questoes = await questoesModels.listarComTopico();
            res.json(questoes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = questoesControllers;