'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, RefreshCw, Users, MessageSquare, TrendingUp } from 'lucide-react'

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    async function fetchLeads() {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('followed_at', { ascending: false })

      if (error) console.error(error)
      else setLeads(data || [])
      setLoading(false)
    }
    fetchLeads()
  }, [])

  const filteredLeads = leads.filter((lead) =>
    lead.username?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10">
      {/* Header Estilo iOS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Leads</h1>
          <p className="text-slate-500 mt-2 font-medium">Acompanhe seus apoiadores em tempo real.</p>
        </div>
        <Button className="ios-button bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 px-6 py-6 text-lg">
          <RefreshCw className="mr-2 h-5 w-5" /> Sincronizar Agora
        </Button>
      </div>

      {/* Stats Cards Modernos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total de Leads', value: leads.length, icon: Users, color: 'text-blue-600' },
          { label: 'Novas Mensagens', value: 12, icon: MessageSquare, color: 'text-purple-600' },
          { label: 'Engajamento', value: '+14%', icon: TrendingUp, color: 'text-emerald-600' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-3xl font-bold mt-1">{stat.value}</p>
            </div>
            <div className={`p-4 rounded-2xl bg-white shadow-sm ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      {/* Tabela Clean / Glassmorphism */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Buscar por nome ou usuário..."
              className="pl-12 py-6 rounded-2xl border-none bg-slate-100/50 focus:bg-white transition-all text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent border-none">
              <TableHead className="py-6 px-6 font-bold text-slate-700">Apoiador</TableHead>
              <TableHead className="font-bold text-slate-700">Status</TableHead>
              <TableHead className="font-bold text-slate-700">Cidade</TableHead>
              <TableHead className="font-bold text-slate-700 text-right px-6">Data</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeads.map((lead) => (
              <TableRow key={lead.id} className="hover:bg-white/40 transition-colors border-white/10">
                <TableCell className="py-5 px-6">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                      {lead.username[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">@{lead.username}</p>
                      <p className="text-sm text-slate-500 font-medium">{lead.full_name || 'Instagram User'}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className="rounded-xl px-4 py-1 bg-blue-50 text-blue-700 border-none font-bold uppercase text-[10px] tracking-widest">
                    {lead.status}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium text-slate-600">{lead.city || 'Almenara, MG'}</TableCell>
                <TableCell className="text-right px-6 font-medium text-slate-400">
                  {new Date(lead.followed_at).toLocaleDateString('pt-BR')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
