const db = require('../config/database');

// Registrar uma nova chapa com a regra absoluta
exports.registrarChapa = async (req, res) => {
    try {
        const { medida_mm } = req.body;

        if (!medida_mm || isNaN(medida_mm)) {
            return res.status(400).json({ error: 'Medida em mm é obrigatória e deve ser um número.' });
        }

        // Regra de Negócio: >= 200 é ESTOQUE, menor é DESCARTE
        const status = medida_mm >= 200 ? 'ESTOQUE' : 'DESCARTE';

        const { rows } = await db.query(
            'INSERT INTO sobras (medida_mm, status) VALUES ($1, $2) RETURNING *',
            [medida_mm, status]
        );

        return res.status(201).json(rows[0]);
    } catch (err) {
        console.error('Erro ao registrar chapa:', err);
        res.status(500).json({ error: 'Erro interno ao registrar chapa.' });
    }
};

// Listar chapas em ESTOQUE (que podem ser despachadas)
exports.listarEstoque = async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM sobras WHERE status = $1 ORDER BY id DESC', ['ESTOQUE']);
        res.status(200).json(rows);
    } catch (err) {
        console.error('Erro ao listar estoque:', err);
        res.status(500).json({ error: 'Erro interno ao listar estoque.' });
    }
};
