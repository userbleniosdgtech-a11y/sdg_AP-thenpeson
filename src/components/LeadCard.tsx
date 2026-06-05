import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User, MessageCircle, MoreHorizontal } from 'lucide-react';

interface LeadCardProps {
  username: string;
  status: string;
  followDate: string;
  tags: string[];
  lastMessage?: string;
}

export const LeadCard: React.FC<LeadCardProps> = ({ 
  username, 
  status, 
  followDate, 
  tags, 
  lastMessage 
}) => {
  return (
    <Card className="overflow-hidden border-slate-200 hover:shadow-md transition-shadow">
      <CardHeader className="p-4 bg-slate-50/50 flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <User className="h-4 w-4" />
          </div>
          <CardTitle className="text-sm font-bold">@{username}</CardTitle>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500 italic">Seguiu em {followDate}</span>
          <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider">
            {status}
          </Badge>
        </div>
        
        {lastMessage && (
          <div className="bg-slate-50 p-2 rounded text-xs text-slate-600 border border-slate-100 italic">
            "{lastMessage}"
          </div>
        )}

        <div className="flex flex-wrap gap-1">
          {tags.map(tag => (
            <Badge key={tag} variant="secondary" className="text-[10px] py-0 px-2 bg-blue-50 text-blue-700 border-none">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 h-8 text-xs">
          <MessageCircle className="mr-2 h-3 w-3" />
          Enviar Mensagem
        </Button>
      </CardFooter>
    </Card>
  );
};
