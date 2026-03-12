CREATE TABLE IF NOT EXISTS sobras (
  id SERIAL PRIMARY KEY,
  medida_mm INTEGER NOT NULL,
  status VARCHAR(20) CHECK (status IN ('ESTOQUE', 'DESCARTE')),
  data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS despachos (
  id SERIAL PRIMARY KEY,
  chapa_id INTEGER REFERENCES sobras(id) ON DELETE CASCADE,
  data_saida TIMESTAMP NOT NULL,
  data_retorno_previsto TIMESTAMP NOT NULL,
  anotacoes TEXT CHECK (char_length(anotacoes) <= 4000), -- Limite aproximado para 60 linhas
  data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
