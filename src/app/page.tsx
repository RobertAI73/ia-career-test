'use client';

import Link from 'next/link';
import { ArrowRight, Shield, Target, TrendingUp, CheckCircle, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B0F17] text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50 bg-[#0B0F17]/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-lg"></div>
            <span className="text-xl font-bold">IA Career Test</span>
          </div>
          <Link 
            href="/dashboard"
            className="text-sm hover:text-[#00E5FF] transition-colors"
          >
            Área Pessoal
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-gradient-to-r from-[#00E5FF]/20 to-[#8A2BE2]/20 rounded-full border border-[#00E5FF]/30">
            <span className="text-sm font-medium bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] bg-clip-text text-transparent">
              Avaliação Profissional Powered by IA
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            O teu emprego vai sobreviver à{' '}
            <span className="bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] bg-clip-text text-transparent">
              Inteligência Artificial?
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Descobre em 3 minutos o risco da tua profissão e o teu caminho para o futuro.
          </p>
          
          <Link 
            href="/teste"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#00E5FF]/50 transition-all duration-300 hover:scale-105"
          >
            Fazer o Teste Agora
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-[#00E5FF]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#00E5FF]/20">
            <div className="w-12 h-12 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-xl flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Avalia o risco da tua profissão</h3>
            <p className="text-gray-400">
              Análise detalhada do impacto da IA na tua área profissional atual.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-[#8A2BE2]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#8A2BE2]/20">
            <div className="w-12 h-12 bg-gradient-to-br from-[#8A2BE2] to-[#00E5FF] rounded-xl flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Descobre carreiras seguras</h3>
            <p className="text-gray-400">
              Recomendações personalizadas de profissões com futuro garantido.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-[#00E5FF]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#00E5FF]/20">
            <div className="w-12 h-12 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Recebe orientação personalizada</h3>
            <p className="text-gray-400">
              Plano de ação concreto para te adaptares ao futuro do trabalho.
            </p>
          </div>
        </div>
      </section>

      {/* Why This Test Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] bg-clip-text text-transparent">
              Porque este teste é importante?
            </h2>
            <div className="space-y-4 text-gray-300 text-lg">
              <p>
                A Inteligência Artificial está a transformar o mercado de trabalho a uma velocidade sem precedentes. 
                Estudos indicam que até 2030, milhões de empregos serão automatizados ou radicalmente transformados.
              </p>
              <p>
                Mas nem tudo são más notícias. Quem se preparar agora terá uma vantagem competitiva enorme. 
                Este teste foi desenvolvido para te dar clareza sobre:
              </p>
              <ul className="space-y-3 mt-6">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#00E5FF] flex-shrink-0 mt-1" />
                  <span>O nível de risco real da tua profissão atual face à automação</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#00E5FF] flex-shrink-0 mt-1" />
                  <span>Quais as competências que precisas desenvolver para te manteres relevante</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#00E5FF] flex-shrink-0 mt-1" />
                  <span>Carreiras alternativas alinhadas com o teu perfil e protegidas da automação</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#00E5FF] flex-shrink-0 mt-1" />
                  <span>Um plano de ação concreto para os próximos 6 meses</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          O que dizem sobre o teste
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              name: "Ana Silva",
              role: "Designer Gráfica",
              text: "Percebi que precisava de evoluir para UX/UI. O plano de 6 meses foi essencial!"
            },
            {
              name: "João Costa",
              role: "Contabilista",
              text: "Descobri áreas da contabilidade que a IA não consegue substituir. Mudei o meu foco."
            },
            {
              name: "Maria Santos",
              role: "Marketing Digital",
              text: "O teste mostrou-me como usar IA a meu favor. Hoje sou mais produtiva e valorizada."
            }
          ].map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#00E5FF]/30 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#00E5FF] text-[#00E5FF]" />
                ))}
              </div>
              <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-gray-400">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#00E5FF]/10 to-[#8A2BE2]/10 border border-[#00E5FF]/30 rounded-3xl p-8 sm:p-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Pronto para descobrir o teu futuro profissional?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Junta-te a milhares de profissionais que já tomaram o controlo da sua carreira.
          </p>
          <Link 
            href="/teste"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] text-white px-10 py-5 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#00E5FF]/50 transition-all duration-300 hover:scale-105"
          >
            Começar o Teste
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>© 2024 IA Career Test. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
