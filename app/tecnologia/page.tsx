'use client'

import React from 'react'
import { motion } from 'motion/react'
import { Activity, ShieldAlert, Cpu, Thermometer, Wind, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const equipment = [
  {
    title: 'Incubadora',
    description: 'Mais do que uma cama de acrílico, é o primeiro "útero artificial" do seu bebé. Mantém a temperatura, humidade e protege-o de ruídos e luz excessiva.',
    icon: Thermometer,
    color: 'bg-amber-50 text-amber-700'
  },
  {
    title: 'Monitor Multiparamétrico',
    description: 'Aquele ecrã com linhas coloridas. Mede a frequência cardíaca, a respiração e a oxigenação. Lembre-se: nós olhamos para o bebé, não só para o ecrã.',
    icon: Activity,
    color: 'bg-blue-50 text-blue-700'
  },
  {
    title: 'Ventilador e CPAP',
    description: 'Ajudam o bebé a respirar enquanto os seus pulmões ainda estão a amadurecer. Pode ser apenas um pequeno suporte (CPAP) ou ajuda total.',
    icon: Wind,
    color: 'bg-emerald-50 text-emerald-700'
  }
]

const glossary = [
  {
    term: 'Bradicardia',
    meaning: 'Quando o coração bate um pouco mais devagar. Na UCIN, muitas vezes acontece porque o bebé se esqueceu de respirar por um segundo. É monitorizado de perto.'
  },
  {
    term: 'Saturação (SpO2)',
    meaning: 'A quantidade de oxigénio no sangue. O normal varia conforme a idade gestacional. Se o alarme apitar para "88%", não entre em pânico: pode ser só um sensor mal colocado.'
  },
  {
    term: 'Idade Corrigida',
    meaning: 'A idade que o bebé teria se tivesse nascido na data prevista (40 semanas). É a idade que usamos para avaliar o seu desenvolvimento.'
  },
  {
    term: 'Icterícia',
    meaning: 'A cor amarelada da pele. Muito comum em prematuros. Trata-se com fototerapia (a "luz azul").'
  },
  {
    term: 'Neonatologista',
    meaning: 'Médico especialista em pediatria com formação dedicada à saúde dos recém-nascidos.'
  }
]

export default function TecnologiaPage() {
  return (
    <main className="min-h-screen bg-[#fdfcf9]">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-emerald-700 font-medium mb-8 hover:underline">
          <ChevronLeft className="w-4 h-4" />
          Voltar ao início
        </Link>

        <section className="mb-20">
          <div className="max-w-3xl mb-12">
            <h1 className="font-serif text-5xl font-bold text-gray-900 mb-6">O Tradutor da UCIN</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              O ambiente da UCIN pode ser assustador inicialmente. Luzes, cabos e bips constantes. O nosso objetivo é desarmar esse medo visual: se entender para que serve cada aparelho, eles deixam de ser ameaças e passam a ser aliados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {equipment.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
              >
                <div className={`mb-6 inline-flex p-3 rounded-2xl ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Alarms Section */}
        <section className="bg-emerald-950 rounded-[3rem] p-8 md:p-16 text-white mb-20 overflow-hidden relative">
          <div className="relative z-10 lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-6">
                Desmistificar os Alarms
              </div>
              <h2 className="font-serif text-4xl font-bold mb-6">O Dicionário dos &quot;Bips&quot;</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 italic">&quot;Mas por que é que apita tanto?&quot;</h4>
                    <p className="text-emerald-100/70 text-sm leading-relaxed">
                      Na maioria das vezes, o seu filho só esticou uma perna e descolou o sensor, ou está a chorar e a frequência cardíaca subiu naturalmente. Se o ecrã ficar vermelho, nós estamos lá em segundos. Se estiver apenas a &quot;bipar&quot;, mantenha a calma e olhe para o seu bebé.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 hidden lg:block">
              <div className="bg-emerald-900/50 backdrop-blur-xl border border-emerald-800 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="space-y-1">
                    <div className="text-[10px] uppercase text-emerald-400 font-bold tracking-widest">Ritmo Cardíaco</div>
                    <div className="text-3xl font-serif">142 <span className="text-sm opacity-50 font-sans">bpm</span></div>
                  </div>
                  <div className="w-24 h-8 bg-emerald-800/80 rounded flex items-center justify-center overflow-hidden">
                    <div className="w-full h-[1px] bg-emerald-400 animate-pulse" />
                  </div>
                </div>
                <div className="h-1 lg:h-px bg-emerald-800 my-6" />
                <div className="space-y-6">
                    <div className="flex justify-between items-end">
                        <span className="text-xs text-emerald-400 font-bold uppercase">SpO2 (Oxigénio)</span>
                        <span className="text-2xl font-serif">96%</span>
                    </div>
                    <div className="w-full bg-emerald-950 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-400 h-full w-[96%]" />
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Glossary */}
        <section>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl font-bold mb-8"
          >
            Glossário de Termos Médicos
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {glossary.map((item, idx) => (
              <motion.div 
                key={item.term} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-gray-100"
              >
                <h4 className="font-bold text-emerald-900 mb-2">{item.term}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.meaning}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
