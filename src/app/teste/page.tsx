'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "Qual é a tua profissão atual?",
    type: "text",
    placeholder: "Ex: Designer, Programador, Contabilista..."
  },
  {
    id: 2,
    question: "Quantas das tuas tarefas diárias são repetitivas?",
    type: "slider",
    min: 0,
    max: 100,
    labels: ["Nenhuma", "Todas"]
  },
  {
    id: 3,
    question: "O teu trabalho exige criatividade e pensamento original?",
    type: "choice",
    options: ["Sempre", "Frequentemente", "Às vezes", "Raramente", "Nunca"]
  },
  {
    id: 4,
    question: "Tomas decisões complexas que afetam outras pessoas?",
    type: "choice",
    options: ["Diariamente", "Semanalmente", "Mensalmente", "Raramente", "Nunca"]
  },
  {
    id: 5,
    question: "O teu trabalho envolve interação humana e empatia?",
    type: "slider",
    min: 0,
    max: 100,
    labels: ["Nada", "Muito"]
  },
  {
    id: 6,
    question: "Usas ferramentas digitais ou software no dia a dia?",
    type: "choice",
    options: ["Constantemente", "Frequentemente", "Às vezes", "Raramente", "Nunca"]
  },
  {
    id: 7,
    question: "O teu trabalho pode ser feito remotamente?",
    type: "yesno",
    options: ["Sim, totalmente", "Parcialmente", "Não"]
  },
  {
    id: 8,
    question: "Precisas de formação especializada ou certificações?",
    type: "yesno",
    options: ["Sim, muita", "Alguma", "Não"]
  },
  {
    id: 9,
    question: "O teu trabalho envolve análise de dados ou padrões?",
    type: "slider",
    min: 0,
    max: 100,
    labels: ["Nunca", "Sempre"]
  },
  {
    id: 10,
    question: "Quantas vezes precisas de resolver problemas únicos e imprevisíveis?",
    type: "choice",
    options: ["Diariamente", "Semanalmente", "Mensalmente", "Raramente", "Nunca"]
  },
  {
    id: 11,
    question: "O teu trabalho exige liderança e gestão de equipas?",
    type: "yesno",
    options: ["Sim, sempre", "Às vezes", "Não"]
  },
  {
    id: 12,
    question: "Trabalhas com as mãos ou com trabalho físico?",
    type: "slider",
    min: 0,
    max: 100,
    labels: ["Nada", "Muito"]
  },
  {
    id: 13,
    question: "O teu setor está a adotar IA ou automação?",
    type: "choice",
    options: ["Sim, rapidamente", "Sim, gradualmente", "Ainda não", "Não sei", "Não"]
  },
  {
    id: 14,
    question: "Estás disposto a aprender novas competências?",
    type: "choice",
    options: ["Muito disposto", "Disposto", "Talvez", "Pouco disposto", "Não"]
  },
  {
    id: 15,
    question: "Qual é o teu principal objetivo profissional?",
    type: "choice",
    options: [
      "Segurança no emprego",
      "Crescimento salarial",
      "Realização pessoal",
      "Equilíbrio vida-trabalho",
      "Impacto social"
    ]
  }
];

export default function TestePage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [textInput, setTextInput] = useState('');
  const [sliderValue, setSliderValue] = useState(50);

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];

  const handleNext = () => {
    // Save answer
    if (question.type === 'text') {
      setAnswers({ ...answers, [question.id]: textInput });
    } else if (question.type === 'slider') {
      setAnswers({ ...answers, [question.id]: sliderValue });
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTextInput('');
      setSliderValue(50);
    } else {
      // Test completed, go to results
      router.push('/resultado');
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleChoiceSelect = (option: string) => {
    setAnswers({ ...answers, [question.id]: option });
    setTimeout(() => {
      handleNext();
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50 bg-[#0B0F17]/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#00E5FF] to-[#8A2BE2] rounded-lg"></div>
            <span className="text-xl font-bold">IA Career Test</span>
          </Link>
          <span className="text-sm text-gray-400">
            Pergunta {currentQuestion + 1} de {questions.length}
          </span>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-white/5">
        <div 
          className="h-full bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Question Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {question.question}
            </h1>
          </div>

          <div className="space-y-6">
            {question.type === 'text' && (
              <div>
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={question.placeholder}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-lg focus:outline-none focus:border-[#00E5FF] transition-colors"
                />
              </div>
            )}

            {question.type === 'slider' && (
              <div className="space-y-6">
                <div className="relative">
                  <input
                    type="range"
                    min={question.min}
                    max={question.max}
                    value={sliderValue}
                    onChange={(e) => setSliderValue(Number(e.target.value))}
                    className="w-full h-3 bg-white/10 rounded-lg appearance-none cursor-pointer slider-thumb"
                    style={{
                      background: `linear-gradient(to right, #00E5FF 0%, #8A2BE2 ${sliderValue}%, rgba(255,255,255,0.1) ${sliderValue}%, rgba(255,255,255,0.1) 100%)`
                    }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>{question.labels?.[0]}</span>
                  <span className="text-2xl font-bold text-white">{sliderValue}%</span>
                  <span>{question.labels?.[1]}</span>
                </div>
              </div>
            )}

            {(question.type === 'choice' || question.type === 'yesno') && (
              <div className="grid grid-cols-1 gap-4">
                {question.options?.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleChoiceSelect(option)}
                    className="bg-white/5 border border-white/10 rounded-xl px-6 py-5 text-left hover:border-[#00E5FF] hover:bg-white/10 transition-all duration-300 text-lg font-medium group"
                  >
                    <span className="group-hover:text-[#00E5FF] transition-colors">
                      {option}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-12">
            {currentQuestion > 0 && (
              <button
                onClick={handlePrevious}
                className="flex items-center gap-2 px-6 py-3 border border-white/20 rounded-xl hover:bg-white/5 transition-all duration-300"
              >
                <ArrowLeft className="w-5 h-5" />
                Anterior
              </button>
            )}
            
            {(question.type === 'text' || question.type === 'slider') && (
              <button
                onClick={handleNext}
                disabled={question.type === 'text' && !textInput}
                className="ml-auto flex items-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#8A2BE2] px-8 py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-[#00E5FF]/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentQuestion === questions.length - 1 ? 'Finalizar' : 'Próxima'}
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #00E5FF, #8A2BE2);
          cursor: pointer;
          box-shadow: 0 0 20px rgba(0, 229, 255, 0.5);
        }
        
        .slider-thumb::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #00E5FF, #8A2BE2);
          cursor: pointer;
          border: none;
          box-shadow: 0 0 20px rgba(0, 229, 255, 0.5);
        }
      `}</style>
    </div>
  );
}
