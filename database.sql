-- =============================================================
-- GESTÃO SUSTENTÁVEL  -  Banco de dados (Supabase / PostgreSQL)
-- Projeto acadêmico - Tecnologia e Desenvolvimento Sustentável
--
-- Como usar:
--   1. Abra o seu projeto no Supabase
--   2. Vá em "SQL Editor"
--   3. Cole todo este arquivo e clique em "Run"
-- =============================================================

-- -------------------------------------------------------------
-- Catálogo de processos (criado somente se ainda não existir)
-- Somente campos de texto. Sem imagens, arquivos, uploads ou blobs.
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS processos (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome        TEXT NOT NULL,
  setor       TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'Em papel'
              CHECK (status IN ('Em papel', 'Em digitalização', 'Digitalizado')),
  descricao   TEXT,
  observacao  TEXT,
  criado_em   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------
-- Segurança (RLS)
-- Demonstração sem login: a chave anon tem leitura e escrita públicas.
-- Use somente descrições gerais de processos; não insira dados pessoais.
-- -------------------------------------------------------------
ALTER TABLE processos ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE processos TO anon;

DROP POLICY IF EXISTS "acesso_publico_demo" ON processos;
CREATE POLICY "acesso_publico_demo"
  ON processos
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

-- -------------------------------------------------------------
-- Rotinas genéricas de RH e apoio administrativo.
-- Não contém dados reais de colaboradores ou empresas.
-- A verificação evita duplicar os exemplos ao executar o script novamente.
-- -------------------------------------------------------------
INSERT INTO processos (nome, setor, status, descricao, observacao)
SELECT exemplo.nome, exemplo.setor, exemplo.status, exemplo.descricao, exemplo.observacao
FROM (VALUES
  ('Controle de ponto eletrônico', 'Recursos Humanos', 'Digitalizado',
   'Acompanhamento dos registros de jornada e das ocorrências de ponto.',
   'Rotina geral; não registrar dados individuais neste catálogo público.'),
  ('Escalas de trabalho', 'Recursos Humanos', 'Em digitalização',
   'Organização e acompanhamento das escalas e jornadas de trabalho.',
   'Exemplo de fluxo para consulta e atualização das escalas.'),
  ('Processos admissionais', 'Recursos Humanos', 'Em digitalização',
   'Acompanhamento das etapas e documentos necessários para novas admissões.',
   'Não anexar nem transcrever documentos pessoais de candidatos.'),
  ('Documentação de colaboradores', 'Recursos Humanos', 'Em papel',
   'Organização e conferência dos documentos funcionais dos colaboradores.',
   'Armazenar documentos reais somente em sistema privado e autorizado.'),
  ('Contratos e assinaturas', 'Recursos Humanos', 'Em digitalização',
   'Controle de contratos e acompanhamento de documentos enviados para assinatura.',
   'Usar apenas descrições genéricas neste catálogo.'),
  ('Exames ocupacionais (ASO)', 'Recursos Humanos', 'Digitalizado',
   'Agendamento e acompanhamento dos exames ocupacionais e respectivos prazos.',
   'Não inserir resultados, laudos ou informações médicas de pessoas.'),
  ('Vale-transporte e benefícios', 'Recursos Humanos', 'Em digitalização',
   'Controle administrativo de solicitações e rotinas de benefícios.',
   'Não registrar valores ou dados pessoais vinculados a colaboradores.'),
  ('Comunicados e e-mails', 'Administrativo', 'Digitalizado',
   'Elaboração de comunicados internos e organização do envio de e-mails.',
   'Exemplo de rotina administrativa sem conteúdo confidencial.'),
  ('Férias, faltas e justificativas', 'Recursos Humanos', 'Em papel',
   'Acompanhamento de períodos de férias, ausências e justificativas.',
   'Não incluir nomes, justificativas individuais ou dados de saúde.'),
  ('Apoio administrativo e rotinas internas', 'Administrativo', 'Digitalizado',
   'Organização de documentos e apoio ao cumprimento das rotinas internas.',
   'Acompanhamento geral dos processos administrativos.')
) AS exemplo(nome, setor, status, descricao, observacao)
WHERE NOT EXISTS (
  SELECT 1
  FROM processos existente
  WHERE existente.nome = exemplo.nome
    AND existente.setor = exemplo.setor
);

-- =============================================================
-- Fim do script.
-- Após executar, abra a aplicação (index.html) com os processos de exemplo.
-- =============================================================
