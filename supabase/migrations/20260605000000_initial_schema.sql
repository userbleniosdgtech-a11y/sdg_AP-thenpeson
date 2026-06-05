-- Tabela principal de Leads
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username TEXT UNIQUE NOT NULL,
    full_name TEXT,
    phone TEXT,
    email TEXT,
    instagram_url TEXT,
    profile_pic_url TEXT,
    followed_at TIMESTAMP WITH TIME ZONE,
    is_follower BOOLEAN DEFAULT TRUE,
    city TEXT,
    age_range TEXT,
    gender TEXT,
    notes TEXT,
    status TEXT DEFAULT 'novo', -- novo, em_contato, apoiador, opositor, etc.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Tags (Categorias)
CREATE TABLE tags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    color TEXT DEFAULT '#3b82f6',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Relacionamento Leads <-> Tags
CREATE TABLE lead_tags (
    lead_id UUID REFERENCES leads(id) ON DELETE CASCADE,
    tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (lead_id, tag_id)
);

-- Tabela de Interações (Mensagens e Comentários)
CREATE TABLE interactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID REFERENCES leads(id) ON DELETE CASCADE,
    type TEXT NOT NULL, -- direct_message, post_comment, reel_comment, story_reaction
    content TEXT,
    timestamp TIMESTAMP WITH TIME ZONE,
    sender TEXT, -- 'lead' ou 'me'
    metadata JSONB, -- Armazenar dados brutos do JSON se necessário
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Métricas Gerais do Perfil
CREATE TABLE profile_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    metric_date DATE NOT NULL,
    total_followers INTEGER,
    new_followers INTEGER,
    unfollowed INTEGER,
    reach INTEGER,
    interactions_count INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_metrics ENABLE ROW LEVEL SECURITY;

-- Criar políticas básicas (apenas usuários autenticados podem ver os dados)
CREATE POLICY "Acesso autenticado para leads" ON leads FOR ALL TO authenticated USING (true);
CREATE POLICY "Acesso autenticado para tags" ON tags FOR ALL TO authenticated USING (true);
CREATE POLICY "Acesso autenticado para lead_tags" ON lead_tags FOR ALL TO authenticated USING (true);
CREATE POLICY "Acesso autenticado para interações" ON interactions FOR ALL TO authenticated USING (true);
CREATE POLICY "Acesso autenticado para métricas" ON profile_metrics FOR ALL TO authenticated USING (true);
