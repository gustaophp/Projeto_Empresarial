const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const sobrasRoutes = require('./routes/sobrasRoutes');
const despachosRoutes = require('./routes/despachosRoutes');

app.use('/api/sobras', sobrasRoutes);
app.use('/api/despachos', despachosRoutes);

// Porta
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
