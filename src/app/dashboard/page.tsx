import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, MessageCircle, Calendar } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    { title: 'Total de Leads', value: '1,284', icon: Users, color: 'text-blue-600' },
    { title: 'Novos Seguidores', value: '+124', icon: TrendingUp, color: 'text-green-600' },
    { title: 'Mensagens Pendentes', value: '43', icon: MessageCircle, color: 'text-amber-600' },
    { title: 'Eventos da Semana', value: '8', icon: Calendar, color: 'text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Bem-vindo, Candidato!</h2>
        <p className="text-slate-500">Aqui está um resumo do que aconteceu na sua campanha hoje.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Engajamento Recente</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center border-2 border-dashed border-slate-200 rounded-lg m-4">
            <span className="text-slate-400">Gráfico de Engajamento será exibido aqui</span>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Últimos Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center font-semibold text-slate-600">
                    {String.fromCharCode(64 + i)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">@usuario_{i}</p>
                    <p className="text-xs text-slate-500">Seguiu há {i * 2} horas</p>
                  </div>
                  <div className="ml-auto font-medium text-blue-600 text-xs">Pendente</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
