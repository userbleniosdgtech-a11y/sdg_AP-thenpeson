'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'

export default function MessagesPage() {
  const [conversations, setConversations] = useState<any[]>([])
  const [selectedLead, setSelectedLead] = useState<any>(null)
  const [messages, setMessages] = useState<any[]>([])

  useEffect(() => {
    async function fetchConversations() {
      const { data } = await supabase
        .from('leads')
        .select('id, username, full_name, interactions(count)')
        .order('username')

      // Filtrar apenas leads que possuem interações
      const withInteractions = data?.filter((l: any) => l.interactions?.[0]?.count > 0) || []
      setConversations(withInteractions)
    }
    fetchConversations()
  }, [])

  useEffect(() => {
    if (selectedLead) {
      async function fetchMessages() {
        const { data } = await supabase
          .from('interactions')
          .select('*')
          .eq('lead_id', selectedLead.id)
          .order('timestamp', { ascending: true })
        setMessages(data || [])
      }
      fetchMessages()
    }
  }, [selectedLead])

  return (
    <div className="flex h-[calc(100vh-2rem)] gap-6 p-6 overflow-hidden">
      {/* Lista de Conversas estilo iOS */}
      <div className="w-1/3 glass-card flex flex-col">
        <div className="p-6 border-b border-white/20">
          <h2 className="text-2xl font-bold text-slate-900">Conversas</h2>
          <p className="text-sm text-slate-500 font-medium">Histórico local importado</p>
        </div>
        <ScrollArea className="flex-1">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setSelectedLead(conv)}
              className={`p-4 mx-2 my-1 rounded-2xl cursor-pointer transition-all ${
                selectedLead?.id === conv.id ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/50'
              }`}
            >
              <p className="font-bold">@{conv.username}</p>
              <p className={`text-xs ${selectedLead?.id === conv.id ? 'text-blue-100' : 'text-slate-500'}`}>
                {conv.full_name || 'Instagram User'}
              </p>
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* Janela de Chat glassmorphism */}
      <div className="flex-1 glass-card flex flex-col relative overflow-hidden">
        {selectedLead ? (
          <>
            <div className="p-6 border-b border-white/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {selectedLead.username[0].toUpperCase()}
                </div>
                <h3 className="font-bold text-xl">@{selectedLead.username}</h3>
              </div>
              <Badge className="bg-emerald-50 text-emerald-700 border-none px-4">Ativo</Badge>
            </div>
            
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === selectedLead.username ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[70%] p-4 rounded-3xl text-sm font-medium shadow-sm ${
                        msg.sender === selectedLead.username
                          ? 'bg-white text-slate-800 rounded-bl-none'
                          : 'bg-blue-600 text-white rounded-br-none'
                      }`}
                    >
                      {msg.content}
                      <p className={`text-[10px] mt-2 opacity-50 ${msg.sender === selectedLead.username ? 'text-slate-400' : 'text-blue-100'}`}>
                        {new Date(msg.timestamp).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </>
        ) : (
          <div className="flex-1 flex flex-center items-center justify-center text-slate-400 italic">
            Selecione uma conversa para ler o histórico
          </div>
        )}
      </div>
    </div>
  )
}
