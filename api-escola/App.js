const express = require('express');
const cors = require('cors');
require('dotenv').config();

const topicosRoutes = require('./src/routes/topicosRoutes');
const questoesRoutes = require('./src/routes/questoesRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/topicos', topicosRoutes);
app.use('/api/questoes', questoesRoutes);

app.get('/', (req, res) => {
    res.json({ 
        message: 'API Escola - MVC',
        rotas_disponiveis: {
            topicos: '/api/topicos',
            questoes: '/api/questoes',
            questoes_por_topico: '/api/questoes/topico/:topid',
            questoes_simples: '/api/questoes/topico/:topid/simples',
            view_completa: '/api/questoes/view/completa'
        }
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📝 Acesse: http://localhost:${PORT}`);
});

module.exports = app;