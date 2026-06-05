import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  // O "verify_token" é um código que você inventa no painel da Meta
  if (mode === 'subscribe' && token === 'thenperson_campanha_2026') {
    return new Response(challenge, { status: 200 });
  }
  return new Response('Token inválido', { status: 403 });
}

export async function POST(request: Request) {
  const body = await request.json();

  // Lógica para processar novos seguidores ou mensagens em tempo real
  if (body.object === 'instagram') {
    for (const entry of body.entry) {
      // Se for uma mensagem (Direct)
      if (entry.messaging) {
        for (const msg of entry.messaging) {
          const senderId = msg.sender.id;
          const text = msg.message.text;

          // 1. Buscar ou Criar o Lead pelo ID do Instagram
          // 2. Salvar na tabela 'interactions'
          console.log(`Nova mensagem de ${senderId}: ${text}`);
        }
      }
      
      // Se for uma mudança no perfil (novo seguidor)
      if (entry.changes) {
        for (const change of entry.changes) {
          if (change.field === 'follower_count') {
             // Atualizar métricas em tempo real
          }
        }
      }
    }
  }

  return NextResponse.json({ received: true });
}
