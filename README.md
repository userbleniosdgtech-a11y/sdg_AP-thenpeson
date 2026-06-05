# Plataforma de Leads - Campanha Thenperson

Esta é a plataforma de CRM personalizada para a campanha do candidato Thenperson, integrada com dados do Instagram.

## Tecnologias
- Next.js 14+
- Supabase (Banco de Dados e Auth)
- Tailwind CSS + shadcn/ui
- Meta Graph API

## Como Iniciar

1. **Configuração do Supabase:**
   - Crie um projeto no [Supabase](https://supabase.com/).
   - Vá em "SQL Editor" e execute o conteúdo do arquivo `supabase/migrations/20260605000000_initial_schema.sql` para criar as tabelas.

2. **Variáveis de Ambiente:**
   - Renomeie o arquivo `.env.example` para `.env.local`.
   - Preencha com suas credenciais do Supabase e da API da Meta.

3. **Instalação:**
   ```bash
   cd platform-leads
   npm install
   ```

4. **Importação dos Dados Locais (Opcional - Requer .env.local configurado):**
   ```bash
   node scripts/import_data.js
   ```
   *Isso importará os seguidores do arquivo JSON exportado do seu Instagram para o banco de dados.*

5. **Executar o Projeto:**
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:3000/dashboard/leads` para ver seus leads.

## Próximos Passos
- Configurar Webhooks na Meta para receber mensagens em tempo real.
- Personalizar as tags de leads (ex: "Voto Confirmado", "Pendente", "Liderança").
- Fazer deploy na Vercel.
