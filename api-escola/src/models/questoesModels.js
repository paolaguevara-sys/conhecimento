const pool = require('../config/database');

const questoesModels = {

    async listarTodos() {
        const result = await pool.query('SELECT * FROM questoes ORDER BY idq');
        return result.rows;
    },


    async listarPorId(id) {
        const result = await pool.query('SELECT * FROM questoes WHERE idq = $1', [id]);
        return result.rows[0];
    },

    async criar({ enunciado, resposta, linkBib, dtpesq, topid }) {
        const result = await pool.query(
            'INSERT INTO questoes (enunciado, resposta, linkBib, dtpesq, topid) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [enunciado, resposta, linkBib, dtpesq, topid]
        );
        return result.rows[0];
    },


    async atualizar(id, { enunciado, resposta, linkBib, dtpesq, topid }) {
        const result = await pool.query(
            'UPDATE questoes SET enunciado = $1, resposta = $2, linkBib = $3, dtpesq = $4, topid = $5 WHERE idq = $6 RETURNING *',
            [enunciado, resposta, linkBib, dtpesq, topid, id]
        );
        return result.rows[0];
    },


    async deletar(id) {
        const result = await pool.query('DELETE FROM questoes WHERE idq = $1 RETURNING *', [id]);
        return result.rows[0];
    },

    
    async listarPorTopico(topid) {
        const result = await pool.query(
            `SELECT q.idq, q.enunciado, q.resposta, q.linkBib, t.nomet AS topico
             FROM questoes q
             INNER JOIN topicos t ON q.topid = t.idt
             WHERE q.topid = $1
             ORDER BY q.idq`,
            [topid]
        );
        return result.rows;
    },

  
    async listarEnunciadoResposta(topid) {
        const result = await pool.query(
            `SELECT q.enunciado, q.resposta
             FROM questoes q
             WHERE q.topid = $1`,
            [topid]
        );
        return result.rows;
    },

    async listarComTopico() {
        const result = await pool.query(
            `SELECT q.idq, q.enunciado, q.resposta, q.linkBib, q.dtpesq, t.nomet AS topico, t.disciplina
             FROM questoes q
             INNER JOIN topicos t ON q.topid = t.idt
             ORDER BY t.idt, q.idq`
        );
        return result.rows;
    }
};

module.exports = questoesModels;