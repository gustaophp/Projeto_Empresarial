const db = require('../config/database');

exports.criarDespacho = async (req, res) => {
    try {
        const { chapa_id, data_retorno_previsto, anotacoes } = req.body;

        // Verificar se a chapa existe e está em ESTOQUE
        const { rows: checagem } = await db.query('SELECT status FROM sobras WHERE id = $1', [chapa_id]);

        if (checagem.length === 0) {
            return res.status(404).json({ error: 'Chapa não encontrada.' });
        }
        if (checagem[0].status !== 'ESTOQUE') {
            return res.status(400).json({ error: 'Somente chapas em ESTOQUE podem ser despachadas.' });
        }

        // Criar despacho
        const data_saida = new Date();
        const { rows } = await db.query(
            'INSERT INTO despachos (chapa_id, data_saida, data_retorno_previsto, anotacoes) VALUES ($1, $2, $3, $4) RETURNING *',
            [chapa_id, data_saida, data_retorno_previsto, anotacoes]
        );

        return res.status(201).json(rows[0]);
    } catch (err) {
        console.error('Erro ao adicionar despacho:', err);
        res.status(500).json({ error: 'Erro interno ao adicionar despacho.' });
    }
};

exports.listarDespachos = async (req, res) => {
    try {
        const { rows } = await db.query(`
      SELECT d.id, d.data_saida, d.data_retorno_previsto, d.anotacoes, s.medida_mm, s.id as chapa_id 
      FROM despachos d
      JOIN sobras s ON s.id = d.chapa_id
      ORDER BY d.data_saida DESC
    `);
        res.status(200).json(rows);
    } catch (err) {
        console.error('Erro ao listar despachos:', err);
        res.status(500).json({ error: 'Erro interno ao listar despachos.' });
    }
};
