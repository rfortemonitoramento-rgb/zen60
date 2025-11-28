# 🗄️ Configuração do Banco de Dados Supabase - Zen60

Este guia explica como configurar o banco de dados Supabase do zero usando o script SQL fornecido.

---

## 📋 Pré-requisitos

1. Conta no Supabase (https://supabase.com)
2. Projeto criado no Supabase
3. Acesso ao SQL Editor do projeto

---

## 🚀 Passo a Passo

### **1. Acessar o SQL Editor**

1. Faça login no [Supabase Dashboard](https://app.supabase.com)
2. Selecione seu projeto Zen60
3. No menu lateral, clique em **SQL Editor**
4. Clique em **New Query**

---

### **2. Executar o Script Completo**

#### **Opção A: Script Único (Recomendado)**

1. Abra o arquivo `supabase-schema.sql`
2. Copie **TODO** o conteúdo
3. Cole no SQL Editor
4. Clique em **RUN** (ou pressione Ctrl+Enter)
5. Aguarde a execução completa (pode levar 10-30 segundos)

✅ **Pronto!** Todo o banco está criado.

---

#### **Opção B: Execução por Seções (Troubleshooting)**

Se houver erros, execute seção por seção:

##### **Seção 1: ENUMS**
```sql
CREATE TYPE routine_intensity AS ENUM ('light', 'medium', 'heavy');
CREATE TYPE emotion_type AS ENUM ('anxious', 'tired', 'irritated', 'unfocused', 'calm');
CREATE TYPE feedback_type AS ENUM ('better', 'same', 'worse');
CREATE TYPE pause_category AS ENUM (
  'breathing',
  'meditation',
  'stretching',
  'visualization',
  'gratitude',
  'energy',
  'focus',
  'sleep'
);
```

##### **Seção 2: TABLES**
Execute todos os `CREATE TABLE` do script.

##### **Seção 3: INDEXES**
Execute todos os `CREATE INDEX` do script.

##### **Seção 4: RLS**
Execute todos os `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`.

##### **Seção 5: POLICIES**
Execute todos os `CREATE POLICY` do script.

##### **Seção 6: FUNCTIONS**
Execute todos os `CREATE OR REPLACE FUNCTION` do script.

##### **Seção 7: TRIGGERS**
Execute todos os `CREATE TRIGGER` do script.

##### **Seção 8 e 9: SEED DATA**
Execute os `INSERT INTO` para planos e pausas.

---

### **3. Verificar a Instalação**

Execute os seguintes comandos para verificar:

```sql
-- Verificar tabelas criadas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- Verificar políticas RLS
SELECT tablename, policyname 
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename;

-- Verificar pausas cadastradas
SELECT title, category, is_premium FROM pauses;

-- Verificar planos de assinatura
SELECT name, price_brl, interval FROM subscription_plans;
```

**Resultado esperado:**
- 7 tabelas criadas: `profiles`, `user_preferences`, `user_stats`, `pauses`, `pause_sessions`, `subscription_plans`, `user_subscriptions`
- Políticas RLS ativas em todas as tabelas
- 10 pausas cadastradas (5 gratuitas, 5 premium)
- 2 planos (Mensal e Anual)

---

### **4. Habilitar Autenticação**

1. Vá em **Authentication** > **Providers**
2. Habilite **Email** (já deve estar habilitado por padrão)
3. Configure opções:
   - ✅ Enable email confirmations (opcional para produção)
   - ✅ Enable email change confirmations
   - ⚙️ Configure SMTP (opcional, usar Magic Link como fallback)

---

### **5. Configurar Variáveis de Ambiente**

No seu projeto OnSpace, você precisará das seguintes variáveis:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-key-aqui
```

**Como obter:**
1. No Supabase Dashboard, vá em **Settings** > **API**
2. Copie:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon/public key** → `VITE_SUPABASE_ANON_KEY`

---

## 🔐 Segurança

### **Row Level Security (RLS)**

Todas as tabelas possuem RLS ativado com as seguintes regras:

- **profiles**: Usuários só veem/editam próprio perfil
- **user_preferences**: Usuários só veem/editam próprias preferências
- **user_stats**: Usuários só veem/editam próprias estatísticas
- **pause_sessions**: Usuários só veem/editam próprias sessões
- **pauses**: Todos podem ver, apenas admins podem criar/editar
- **subscription_plans**: Todos podem ver planos ativos
- **user_subscriptions**: Usuários só veem/editam própria assinatura

---

## 📊 Estrutura do Banco

### **Tabelas Principais**

| Tabela | Descrição | Relações |
|--------|-----------|----------|
| `profiles` | Perfil do usuário | Estende `auth.users` |
| `user_preferences` | Preferências e onboarding | → `profiles` |
| `user_stats` | Estatísticas e gamificação | → `profiles` |
| `pauses` | Catálogo de pausas | - |
| `pause_sessions` | Histórico de pausas | → `profiles`, `pauses` |
| `subscription_plans` | Planos de assinatura | - |
| `user_subscriptions` | Assinaturas ativas | → `profiles`, `plans` |

### **Triggers Automáticos**

1. **on_auth_user_created**: Cria perfil, preferências e stats quando usuário se registra
2. **on_pause_completed**: Atualiza estatísticas quando pausa é completada
3. **on_subscription_change**: Atualiza status premium quando assinatura muda
4. **update_updated_at**: Atualiza timestamp de modificação automaticamente

---

## 🧪 Testar o Banco

### **Criar um usuário de teste**

1. Vá em **Authentication** > **Users**
2. Clique em **Add user** > **Create new user**
3. Preencha:
   - Email: `teste@zen60.com`
   - Password: `123456`
   - User Metadata: `{"name": "Usuário Teste"}`
4. Clique em **Create user**

### **Verificar dados criados automaticamente**

```sql
-- Ver perfil criado
SELECT * FROM profiles WHERE id = (
  SELECT id FROM auth.users WHERE email = 'teste@zen60.com'
);

-- Ver preferências criadas
SELECT * FROM user_preferences WHERE user_id = (
  SELECT id FROM auth.users WHERE email = 'teste@zen60.com'
);

-- Ver estatísticas criadas
SELECT * FROM user_stats WHERE user_id = (
  SELECT id FROM auth.users WHERE email = 'teste@zen60.com'
);
```

---

## 🔧 Manutenção

### **Adicionar novas pausas**

```sql
INSERT INTO pauses (title, description, category, duration, audio_url, script_text, is_premium)
VALUES (
  'Nova Pausa',
  'Descrição da pausa',
  'breathing',
  60,
  '/audio/nova-pausa.mp3',
  'Texto do script...',
  false
);
```

### **Promover usuário para Premium (manual)**

```sql
UPDATE profiles 
SET is_premium = true 
WHERE id = 'user-id-aqui';
```

### **Ver estatísticas gerais**

```sql
-- Total de usuários
SELECT COUNT(*) FROM profiles;

-- Total de pausas completadas
SELECT COUNT(*) FROM pause_sessions WHERE completed = true;

-- Usuários premium
SELECT COUNT(*) FROM profiles WHERE is_premium = true;

-- Pausas mais populares
SELECT 
  p.title,
  COUNT(ps.id) as total_sessions
FROM pause_sessions ps
JOIN pauses p ON ps.pause_id = p.id
WHERE ps.completed = true
GROUP BY p.title
ORDER BY total_sessions DESC
LIMIT 10;
```

---

## ❌ Resetar o Banco (Cuidado!)

Se precisar recomeçar do zero:

```sql
-- ATENÇÃO: Isso apaga TODOS os dados!
DROP VIEW IF EXISTS user_complete_data CASCADE;
DROP VIEW IF EXISTS pause_sessions_detailed CASCADE;
DROP TABLE IF EXISTS user_subscriptions CASCADE;
DROP TABLE IF EXISTS pause_sessions CASCADE;
DROP TABLE IF EXISTS user_stats CASCADE;
DROP TABLE IF EXISTS user_preferences CASCADE;
DROP TABLE IF EXISTS pauses CASCADE;
DROP TABLE IF EXISTS subscription_plans CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;
DROP TYPE IF EXISTS pause_category CASCADE;
DROP TYPE IF EXISTS feedback_type CASCADE;
DROP TYPE IF EXISTS emotion_type CASCADE;
DROP TYPE IF EXISTS routine_intensity CASCADE;
```

Depois execute novamente o script completo.

---

## 📚 Recursos Adicionais

- [Documentação Supabase](https://supabase.com/docs)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Triggers Guide](https://supabase.com/docs/guides/database/triggers)

---

## ✅ Checklist Final

- [ ] Script SQL executado com sucesso
- [ ] Tabelas criadas (7 tabelas)
- [ ] RLS habilitado em todas as tabelas
- [ ] Triggers criados (6 triggers)
- [ ] Seed data inserido (pausas e planos)
- [ ] Autenticação configurada
- [ ] Variáveis de ambiente adicionadas ao projeto
- [ ] Usuário de teste criado e validado

---

🎉 **Banco pronto!** Agora você pode conectar o projeto OnSpace ao Supabase e começar a usar.
