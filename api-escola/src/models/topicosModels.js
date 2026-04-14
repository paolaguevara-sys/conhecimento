const pool = require('../config/database');

const topicosModels = {
    
    async listarTodos() {
        const result = await pool.query('SELECT * FROM topicos ORDER BY idt');
        return result.rows;
    },

    
    async listarPorId(id) {
        const result = await pool.query('SELECT * FROM topicos WHERE idt = $1', [id]);
        return result.rows[0];
    },


    async criar({ nomet, disciplina, professor }) {
        const result = await pool.query(
            'INSERT INTO topicos (nomet, disciplina, professor) VALUES ($1, $2, $3) RETURNING *',
            [nomet, disciplina, professor]
        );
        return result.rows[0];
    },


    async atualizar(id, { nomet, disciplina, professor }) {
        const result = await pool.query(
            'UPDATE topicos SET nomet = $1, disciplina = $2, professor = $3 WHERE idt = $4 RETURNING *',
            [nomet, disciplina, professor, id]
        );
        return result.rows[0];
    },


    async deletar(id) {
        const result = await pool.query('DELETE FROM topicos WHERE idt = $1 RETURNING *', [id]);
        return result.rows[0];
    }
};

module.exports = topicosModels;