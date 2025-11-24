'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, TrendingUp, Share2, Download, Lock } from 'lucide-react';

export default function ResultadoPage() {
  const [showShareDiscount, setShowShareDiscount] = useState(false);
  
  // Mock risk score (in real app, this would be calculated from answers)
  const riskScore = 67;
  
  const getRiskColor = (score: number) => {
    if (score < 33) return { bg: 'from-green-500 to-emerald-500', text: 'text-green-400', label: 'Baixo Risco' };
    if (score < 66) return { bg: 'from-yellow-500 to-orange-500', text: 'text-yellow-400', label: 'Risco Moderado' };
    return { bg: 'from-red-500 to-rose-500', text: 'text-red-400', label: 'Alto Risco' };
  };

  const riskInfo = getRiskColor(riskScore);

  const recommendedCareers = [
    {
      title: "Especialista em IA e Machine Learning",
      description: "Profissional que desenvolve e treina sistemas de inteligência artificial",
      growth: "+145%",
      salary: "€45k - €85k"
    },
    {
      title: "UX/UI Designer com foco em IA",
      description: "Designer que cria interfaces intuitivas para produtos baseados em IA",
      growth: "+98%",
      salary: "€35k - €65k"
    },
    {
      title: "Consultor de Transformação Digital",
      description: "Ajuda empresas a integrarem IA e automação nos seus processos",
      growth: "+112%",
      salary: "€40k - €75k"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B0F17] text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50 bg-[#0B0F17]/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-lg"></div>
            <span className="text-xl font-bold">IA Career Test</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          {/* Results Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              O Teu Resultado
            </h1>
            <p className="text-xl text-gray-400">
              Análise completa do risco da tua profissão
            </p>
          </div>

          {/* Risk Score Card */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12 mb-8">
            <div className="flex items-center justify-center mb-6">
              <AlertTriangle className={`w-16 h-16 ${riskInfo.text}`} />
            </div>
            
            <div className="text-center mb-8">
              <div className="text-7xl sm:text-8xl font-bold mb-4 bg-gradient-to-r ${riskInfo.bg} bg-clip-text text-transparent">
                {riskScore}%
              </div>
              <div className={`text-2xl font-semibold ${riskInfo.text}`}>
                {riskInfo.label}
              </div>
            </div>

            {/* Visual Risk Bar */}
            <div className="relative w-full h-4 bg-white/10 rounded-full overflow-hidden mb-8">
              <div 
                className={`absolute left-0 top-0 h-full bg-gradient-to-r ${riskInfo.bg} transition-all duration-1000`}
                style={{ width: `${riskScore}%` }}
              ></div>
            </div>

            {/* Score Explanation Placeholder */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">O que significa este score?</h3>
              <div className="text-gray-400 space-y-2">
                <p>
                  Com base nas tuas respostas, a tua profissão tem um <strong className={riskInfo.text}>risco {riskInfo.label.toLowerCase()}</strong> de ser significativamente impactada pela automação e IA nos próximos 5-10 anos.
                </p>
                <div className="mt-4 p-4 bg-[#00E5FF]/10 border border-[#00E5FF]/30 rounded-lg">
                  <p className="text-sm text-[#00E5FF]">
                    🔒 <strong>Análise detalhada disponível no relatório premium</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Careers */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-6">
              Carreiras Recomendadas para Ti
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {recommendedCareers.map((career, index) => (
                <div 
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-[#00E5FF]/50 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
                    <h3 className="text-xl font-bold">{career.title}</h3>
                    <div className="flex gap-3 text-sm">
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full">
                        {career.growth} crescimento
                      </span>
                      <span className="px-3 py-1 bg-[#00E5FF]/20 text-[#00E5FF] rounded-full">
                        {career.salary}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-400">{career.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 rounded-lg">
              <p className="text-sm text-[#8A2BE2]">
                🔒 <strong>Análise completa de 10+ carreiras personalizadas no relatório premium</strong>
              </p>
            </div>
          </div>

          {/* Premium CTA */}
          <div className="bg-gradient-to-br from-[#00E5FF]/10 to-[#8A2BE2]/10 border-2 border-[#00E5FF]/30 rounded-3xl p-8 sm:p-12">
            <div className="text-center mb-8">
              <div className="inline-block p-3 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-2xl mb-4">
                <Lock className="w-8 h-8" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Desbloqueia o Teu Plano Completo
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                Recebe um relatório detalhado com o teu caminho personalizado para o futuro
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00E5FF] flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm">✓</span>
                </div>
                <span>Análise detalhada do teu perfil profissional</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00E5FF] flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm">✓</span>
                </div>
                <span>Lista completa de carreiras recomendadas</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00E5FF] flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm">✓</span>
                </div>
                <span>Plano de ação para os próximos 6 meses</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00E5FF] flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm">✓</span>
                </div>
                <span>Ações concretas para os próximos 7 dias</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00E5FF] flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm">✓</span>
                </div>
                <span>Acesso à área pessoal com progresso</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00E5FF] flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm">✓</span>
                </div>
                <span>Sugestões semanais personalizadas</span>
              </div>
            </div>

            <div className="text-center">
              {!showShareDiscount ? (
                <>
                  <div className="mb-6">
                    <div className="text-5xl font-bold mb-2">19,90€</div>
                    <p className="text-gray-400">Pagamento único • Acesso vitalício</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      href="/premium"
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#00E5FF]/50 transition-all duration-300 hover:scale-105"
                    >
                      Quero o Meu Plano Completo
                    </Link>
                    <button
                      onClick={() => setShowShareDiscount(true)}
                      className="inline-flex items-center justify-center gap-2 border-2 border-[#00E5FF] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#00E5FF]/10 transition-all duration-300"
                    >
                      <Share2 className="w-5 h-5" />
                      Partilhar e Poupar 30%
                    </button>
                  </div>
                </>
              ) : (
                <div className="bg-white/5 border border-[#00E5FF] rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4">Partilha e Poupa 30%!</h3>
                  <p className="text-gray-300 mb-6">
                    Partilha o teste com 3 amigos e recebe o relatório premium por apenas <strong className="text-[#00E5FF]">13,90€</strong>
                  </p>
                  <div className="flex gap-4 justify-center">
                    <button className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                      Facebook
                    </button>
                    <button className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700 transition-colors">
                      WhatsApp
                    </button>
                    <button className="px-6 py-3 bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors">
                      LinkedIn
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Download Free Summary */}
          <div className="mt-8 text-center">
            <button className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <Download className="w-5 h-5" />
              Descarregar resumo gratuito (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
