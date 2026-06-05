const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Erro: Credenciais do Supabase não configuradas no .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);
const DATA_PATH = path.join(__dirname, '../../');

async function importFollowers() {
  console.log('--- 1. Importando Seguidores ---');
  const followersPath = path.join(DATA_PATH, 'connections/followers_and_following/followers_1.json');
  if (!fs.existsSync(followersPath)) {
    console.log('Aviso: Arquivo de seguidores não encontrado.');
    return;
  }

  const followersData = JSON.parse(fs.readFileSync(followersPath, 'utf8'));
  const leads = followersData.map(item => ({
    username: item.string_list_data[0].value,
    instagram_url: item.string_list_data[0].href,
    followed_at: new Date(item.string_list_data[0].timestamp * 1000).toISOString(),
    is_follower: true,
    status: 'novo'
  }));

  const { error } = await supabase.from('leads').upsert(leads, { onConflict: 'username' });
  if (error) console.error('Erro nos seguidores:', error);
  else console.log(`Sucesso: ${leads.length} leads atualizados.`);
}

async function importMessages() {
  console.log('--- 2. Importando Mensagens (Directs) ---');
  const inboxPath = path.join(DATA_PATH, 'your_instagram_activity/messages/inbox');
  if (!fs.existsSync(inboxPath)) {
    console.log('Aviso: Pasta de mensagens não encontrada em:', inboxPath);
    return;
  }

  const folders = fs.readdirSync(inboxPath);
  let totalMessages = 0;
  let leadsLinked = 0;

  for (const folder of folders) {
    const filePath = path.join(inboxPath, folder, 'message_1.json');
    if (fs.existsSync(filePath)) {
      const chatData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      // Extrair username do nome da pasta (ex: usuario_123456 -> usuario)
      const username = folder.replace(/_\d+$/, '');

      const { data: lead } = await supabase.from('leads').select('id').eq('username', username).single();

      if (lead) {
        leadsLinked++;
        const messages = chatData.messages
          .filter(m => m.content || m.share)
          .map(m => ({
            lead_id: lead.id,
            type: 'direct_message',
            content: m.content || (m.share ? `[Compartilhado: ${m.share.link || ''}]` : '[Mídia]'),
            timestamp: new Date(m.timestamp_ms).toISOString(),
            sender: m.sender_name,
            metadata: m
          }));

        if (messages.length > 0) {
          const { error } = await supabase.from('interactions').upsert(messages);
          if (error) console.error(`Erro ao inserir mensagens de ${username}:`, error);
          else totalMessages += messages.length;
        }
      }
    }
  }
  console.log(`Sucesso: ${totalMessages} mensagens importadas e vinculadas a ${leadsLinked} leads.`);
}

async function run() {
  await importFollowers();
  await importMessages();
  console.log('--- PROCESSO FINALIZADO ---');
}

run();
