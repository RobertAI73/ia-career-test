'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Circle, TrendingUp, Calendar, Target, Lightbulb, Download, LogOut } from 'lucide-react';

export default function DashboardPage() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const weeklyTasks = [
    { id: '1', title: 'Completar curso de Python básico', category: 'Aprendizagem' },
    { id: '2', title: 'Atualizar perfil LinkedIn', category: 'Networking' },
    { id: '3', title: 'Ler artigo sobre IA no teu setor', category: 'Pesquisa' },
    { id: '4', title: 'Praticar 30min de nova competência', category: 'Prática' },
    { id: '5', title: 'Conectar com 3 profissionais da área', category: 'Networking' }
  ];

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercentage = (completedCount / weeklyTasks.length) * 100;

  return (
    <div className="min-h-screen bg-[#0B0F17] text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50 bg-[#0B0F17]/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-lg"></div>
            <span className="text-xl font-bold">IA Career Test</span>
          </Link>
          <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Bem-vindo de volta! 👋
            </h1>
            <p className="text-xl text-gray-400">
              Continua a trabalhar no teu plano de carreira
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Progress Overview */}
              <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold">O Teu Progresso</h2>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Progresso Geral</span>
                    <span className="text-2xl font-bold text-[#00E5FF]">{Math.round(progressPercentage)}%</span>
                  </div>
                  <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] transition-all duration-500"
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-[#00E5FF] mb-1">{completedCount}</div>
                    <div className="text-sm text-gray-400">Tarefas Completas</div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-[#8A2BE2] mb-1">12</div>
                    <div className="text-sm text-gray-400">Dias Ativos</div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-green-400 mb-1">3</div>
                    <div className="text-sm text-gray-400">Objetivos Atingidos</div>
                  </div>
                </div>
              </section>

              {/* Weekly Tasks */}
              <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8A2BE2] to-[#00E5FF] rounded-xl flex items-center justify-center">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold">Tarefas desta Semana</h2>
                  </div>
                  <span className="text-sm text-gray-400">
                    {completedCount}/{weeklyTasks.length} completas
                  </span>
                </div>

                <div className="space-y-3">
                  {weeklyTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => toggleCheck(task.id)}
                      className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:border-[#00E5FF]/50 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="flex-shrink-0">
                        {checkedItems[task.id] ? (
                          <CheckCircle className="w-6 h-6 text-[#00E5FF]" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-400 group-hover:text-[#00E5FF] transition-colors" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${checkedItems[task.id] ? 'line-through text-gray-500' : ''}`}>
                          {task.title}
                        </h3>
                        <span className="text-sm text-gray-400">{task.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Premium Report Access */}
              <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold">O Teu Relatório Premium</h2>
                </div>

                <p className="text-gray-400 mb-6">
                  Acede ao teu plano completo de carreira a qualquer momento
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/premium"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] px-6 py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-[#00E5FF]/50 transition-all duration-300"
                  >
                    Ver Relatório Completo
                  </Link>
                  <button className="inline-flex items-center justify-center gap-2 border-2 border-[#00E5FF] px-6 py-3 rounded-xl font-semibold hover:bg-[#00E5FF]/10 transition-all duration-300">
                    <Download className="w-5 h-5" />
                    Download PDF
                  </button>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Weekly Suggestion */}
              <section className="bg-gradient-to-br from-[#00E5FF]/10 to-[#8A2BE2]/10 border-2 border-[#00E5FF]/30 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold">Sugestão da Semana</h3>
                </div>

                <div className="bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 rounded-xl p-4 mb-4">
                  <p className="text-[#8A2BE2] font-semibold text-sm mb-2">
                    🤖 Espaço Reservado para Conteúdo Gerado por IA
                  </p>
                  <p className="text-xs text-gray-400">
                    [PROMPT SECUNDÁRIO #4 - SUGESTÕES SEMANAIS]<br/>
                    Sugestão personalizada baseada no progresso do utilizador,
                    incluindo recursos, dicas práticas e próximos passos recomendados.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-[#00E5FF]">Foco desta semana:</h4>
                    <p className="text-sm text-gray-300">
                      Desenvolver competências em Python para análise de dados
                    </p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-[#8A2BE2]">Recurso recomendado:</h4>
                    <p className="text-sm text-gray-300">
                      Curso "Python for Data Science" no Coursera
                    </p>
                  </div>
                </div>
              </section>

              {/* Quick Stats */}
              <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-4">Estatísticas Rápidas</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Score de Risco</span>
                    <span className="text-lg font-bold text-red-400">67%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Carreiras Exploradas</span>
                    <span className="text-lg font-bold text-[#00E5FF]">5/10</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Cursos Iniciados</span>
                    <span className="text-lg font-bold text-[#8A2BE2]">3</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Conexões Feitas</span>
                    <span className="text-lg font-bold text-green-400">12</span>
                  </div>
                </div>
              </section>

              {/* Next Milestone */}
              <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-4">Próximo Marco</h3>
                <div className="text-center py-4">
                  <div className="text-4xl mb-2">🎯</div>
                  <p className="text-sm text-gray-400 mb-2">Completar Mês 1 do Plano</p>
                  <div className="text-2xl font-bold text-[#00E5FF]">3 dias</div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
