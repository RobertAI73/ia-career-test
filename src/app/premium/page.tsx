'use client';

import Link from 'next/link';
import { Download, Save, CheckCircle, Target, TrendingUp, Calendar, Zap } from 'lucide-react';

export default function PremiumPage() {
  return (
    <div className="min-h-screen bg-[#0B0F17] text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50 bg-[#0B0F17]/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-lg"></div>
            <span className="text-xl font-bold">IA Career Test</span>
          </Link>
          <Link 
            href="/dashboard"
            className="text-sm hover:text-[#00E5FF] transition-colors"
          >
            Área Pessoal
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#00E5FF]/20 to-[#8A2BE2]/20 rounded-full border border-[#00E5FF]/30 mb-4">
              <span className="text-sm font-medium bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] bg-clip-text text-transparent">
                Relatório Premium Desbloqueado
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              O Teu Plano Completo de Carreira
            </h1>
            <p className="text-xl text-gray-400">
              Análise detalhada e caminho personalizado para o teu futuro profissional
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] px-6 py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-[#00E5FF]/50 transition-all duration-300">
              <Download className="w-5 h-5" />
              Download PDF
            </button>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#00E5FF] px-6 py-3 rounded-xl font-semibold hover:bg-[#00E5FF]/10 transition-all duration-300"
            >
              <Save className="w-5 h-5" />
              Guardar no Meu Painel
            </Link>
          </div>

          {/* Report Content */}
          <div className="space-y-8">
            {/* Introduction Section */}
            <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Introdução</h2>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Parabéns por dares este passo importante na tua carreira! Este relatório foi criado especialmente para ti, 
                  com base nas tuas respostas e no teu perfil profissional único.
                </p>
                <div className="bg-[#00E5FF]/10 border border-[#00E5FF]/30 rounded-xl p-6 mt-6">
                  <p className="text-[#00E5FF] font-semibold mb-2">
                    🤖 Espaço Reservado para Conteúdo Gerado por IA
                  </p>
                  <p className="text-sm text-gray-400">
                    [PROMPT SECUNDÁRIO #1 - INTRODUÇÃO PERSONALIZADA]<br/>
                    Este bloco será preenchido com uma introdução personalizada baseada nas respostas do utilizador,
                    incluindo contexto sobre a sua profissão atual e objetivos.
                  </p>
                </div>
              </div>
            </section>

            {/* Detailed Score Explanation */}
            <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8A2BE2] to-[#00E5FF] rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Explicação Detalhada do Teu Score</h2>
              </div>
              <div className="mb-6">
                <div className="text-6xl font-bold mb-4 bg-gradient-to-r from-red-500 to-rose-500 bg-clip-text text-transparent">
                  67% Risco
                </div>
              </div>
              <div className="bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 rounded-xl p-6">
                <p className="text-[#8A2BE2] font-semibold mb-2">
                  🤖 Espaço Reservado para Conteúdo Gerado por IA
                </p>
                <p className="text-sm text-gray-400">
                  [PROMPT SECUNDÁRIO #3 - EXPLICAÇÃO DO SCORE]<br/>
                  Análise detalhada do score de risco, incluindo:<br/>
                  • Fatores que contribuem para o score<br/>
                  • Comparação com outras profissões<br/>
                  • Tendências do mercado na área<br/>
                  • Impacto específico da IA na profissão<br/>
                  • Oportunidades de adaptação
                </p>
              </div>
            </section>

            {/* Professional Profile */}
            <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">O Teu Perfil Profissional</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#00E5FF]">Pontos Fortes</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>[Será preenchido por IA]</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#8A2BE2]">Áreas de Desenvolvimento</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <Target className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span>[Será preenchido por IA]</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bg-[#00E5FF]/10 border border-[#00E5FF]/30 rounded-xl p-6">
                <p className="text-[#00E5FF] font-semibold mb-2">
                  🤖 Espaço Reservado para Conteúdo Gerado por IA
                </p>
                <p className="text-sm text-gray-400">
                  [PROMPT SECUNDÁRIO - PERFIL PROFISSIONAL]<br/>
                  Análise completa incluindo competências atuais, experiência, estilo de trabalho,
                  valores profissionais e potencial de adaptação.
                </p>
              </div>
            </section>

            {/* Recommended Careers */}
            <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8A2BE2] to-[#00E5FF] rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Carreiras Recomendadas (Top 10)</h2>
              </div>
              <div className="bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 rounded-xl p-6 mb-6">
                <p className="text-[#8A2BE2] font-semibold mb-2">
                  🤖 Espaço Reservado para Conteúdo Gerado por IA
                </p>
                <p className="text-sm text-gray-400">
                  [PROMPT SECUNDÁRIO #2 - CARREIRAS RECOMENDADAS]<br/>
                  Lista completa de 10 carreiras personalizadas, cada uma com:<br/>
                  • Descrição detalhada<br/>
                  • Requisitos e competências necessárias<br/>
                  • Potencial de crescimento<br/>
                  • Faixa salarial<br/>
                  • Nível de proteção contra automação<br/>
                  • Caminho de transição desde a profissão atual
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold">Carreira #{i}</h3>
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                        +120% crescimento
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">[Conteúdo será gerado por IA]</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 6-Month Plan */}
            <section className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Plano de Ação - 6 Meses</h2>
              </div>
              <div className="bg-[#00E5FF]/10 border border-[#00E5FF]/30 rounded-xl p-6 mb-6">
                <p className="text-[#00E5FF] font-semibold mb-2">
                  🤖 Espaço Reservado para Conteúdo Gerado por IA
                </p>
                <p className="text-sm text-gray-400">
                  [PROMPT SECUNDÁRIO - PLANO 6 MESES]<br/>
                  Plano detalhado mês a mês com objetivos específicos, cursos recomendados,
                  competências a desenvolver e marcos de progresso.
                </p>
              </div>
              <div className="space-y-4">
                {['Mês 1-2', 'Mês 3-4', 'Mês 5-6'].map((period, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-lg font-bold mb-2 text-[#00E5FF]">{period}</h3>
                    <p className="text-gray-400 text-sm">[Objetivos e ações serão gerados por IA]</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Next 7 Days */}
            <section className="bg-gradient-to-br from-[#00E5FF]/10 to-[#8A2BE2]/10 border-2 border-[#00E5FF]/30 rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Ações para os Próximos 7 Dias</h2>
              </div>
              <p className="text-gray-300 mb-6">
                Começa já hoje! Estas são as ações concretas que deves tomar esta semana:
              </p>
              <div className="bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 rounded-xl p-6 mb-6">
                <p className="text-[#8A2BE2] font-semibold mb-2">
                  🤖 Espaço Reservado para Conteúdo Gerado por IA
                </p>
                <p className="text-sm text-gray-400">
                  [PROMPT SECUNDÁRIO - PRÓXIMOS 7 DIAS]<br/>
                  Lista de 5-7 ações específicas e práticas para começar imediatamente,
                  com prazos e recursos necessários.
                </p>
              </div>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((day) => (
                  <div key={day} className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-lg flex items-center justify-center flex-shrink-0 font-bold">
                      {day}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Dia {day}</h4>
                      <p className="text-sm text-gray-400">[Ação específica será gerada por IA]</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#00E5FF]/50 transition-all duration-300 hover:scale-105"
            >
              Ir para a Área Pessoal
            </Link>
            <p className="text-gray-400 mt-4">
              Acompanha o teu progresso e recebe sugestões semanais personalizadas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
