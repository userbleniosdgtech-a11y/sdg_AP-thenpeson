import Link from "next/link";
import { LayoutDashboard, Users, MessageSquare, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <header className="px-8 h-20 flex items-center justify-between bg-white border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <LayoutDashboard className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">CRM Eleitoral</span>
        </div>
        <Link 
          href="/dashboard" 
          className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-sm"
        >
          Entrar no Painel
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center py-20 px-4">
        <div className="max-w-4xl w-full text-center space-y-8">
          <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            Campanha 2026
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Gerencie sua campanha com <span className="text-blue-600">inteligência de dados</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Transforme seguidores em eleitores. A plataforma definitiva para organizar seus leads, monitorar engajamento e automatizar sua comunicação eleitoral.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              href="/dashboard" 
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
            >
              Começar Agora
            </Link>
            <button className="w-full sm:w-auto bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
              Ver Demonstração
            </button>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
          {[
            { 
              icon: Users, 
              title: "Gestão de Leads", 
              desc: "Organize todos os seus seguidores e contatos em um só lugar com tags personalizadas." 
            },
            { 
              icon: MessageSquare, 
              title: "Comunicação Direta", 
              desc: "Mantenha o diálogo aberto com seus eleitores através de integrações inteligentes." 
            },
            { 
              icon: ShieldCheck, 
              title: "Segurança de Dados", 
              desc: "Sua campanha protegida com criptografia de ponta e conformidade com a LGPD." 
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-8 border-t border-slate-200 text-center text-slate-400 text-sm">
        © 2026 CRM Eleitoral - Plataforma de Inteligência Política.
      </footer>
    </div>
  );
}
