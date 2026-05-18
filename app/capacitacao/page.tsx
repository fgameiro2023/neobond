'use client'

import React from 'react'
import { motion } from 'motion/react'
import Image from 'next/image'
import { Heart, HandHeart, BookOpen, Sun, ChevronLeft, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const tasks = [
  {
    title: 'Higiene do Conforto',
    description: 'Pode limpar os olhos do seu bebé com uma compressa humedecida ou ajudar na muda da fralda pelas portinhas da incubadora.',
  },
  {
    title: 'Segurar a Cabecinha',
    description: 'Durante os procedimentos médicos, a sua mão pode servir de berço, acalmando o bebé com o seu toque firme e quente.',
  },
  {
    title: 'Ler ou Cantar',
    description: 'O seu bebé conhece a sua voz desde o útero. Ler uma história em voz baixa é fundamental para o desenvolvimento neurológico.',
  },
  {
    title: 'Preparar a Amamentação',
    description: 'Mesmo que ele ainda não mame no peito, a sua presença e a extração de leite são atos de cuidado supremo.',
  }
]

const signals = [
  {
    status: 'Stress / Cansaço',
    color: 'bg-red-50 border-red-100',
    iconColor: 'text-red-500',
    symptoms: ['Mão em "Stop" (dedos abertos)', 'Bocejos seguidos', 'Soluços persistentes', 'Cor pálida ou azulada', 'Músculos muito esticados']
  },
  {
    status: 'Bem-estar / Relaxamento',
    color: 'bg-emerald-50 border-emerald-100',
    iconColor: 'text-emerald-500',
    symptoms: ['Mãos fechadas junto à cara', 'Procura de sucção (boca)', 'Cor rosada e estável', 'Corpo relaxado e "fofinho"', 'Olhar focado e sereno']
  }
]

export default function CapacitacaoPage() {
  return (
    <main className="min-h-screen bg-[#fdfcf9]">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-emerald-700 font-medium mb-8 hover:underline">
          <ChevronLeft className="w-4 h-4" />
          Voltar ao início
        </Link>

        {/* Hero */}
        <section className="mb-20">
          <div className="max-w-3xl mb-12">
            <h1 className="font-serif text-5xl font-bold text-emerald-950 mb-6">O Seu Papel é Único</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Muitos pais sentem que, na UCIN, o bebé pertence à equipa de saúde. Viemos dizer-lhe que isso não é verdade. O tratamento clínico é nosso, mas o amor, o vínculo e a proteção são seus. Devolvemos-lhe o seu lugar.
            </p>
          </div>

          {/* Kangaroo Care Feature */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-[3rem] shadow-xl shadow-emerald-900/5 p-8 md:p-16 border border-emerald-50"
          >
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold">
                  <Sun className="w-4 h-4" />
                  <span>Método Canguru</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">O Poder da Pele com Pele</h2>
                <p className="text-gray-600 leading-relaxed">
                  Se a situação clínica do seu bebé o permitir, poderá realizar o Método Canguru que consiste em colocar o bebé despido (apenas com fralda) contra o seu peito nu. É o &quot;medicamento&quot; mais potente que existe para a estabilidade do bebé.
                </p>
                <div className="space-y-4">
                  {[
                    'Estabiliza a temperatura e o ritmo cardíaco',
                    'Melhora a qualidade do sono e o ganho de peso',
                    'Reduz o stress e a dor do bebé',
                    'Fortalece a confiança dos pais nos cuidados'
                  ].map(benefit => (
                    <div key={benefit} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span className="text-sm font-medium text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-12 lg:mt-0 relative">
                <div className="aspect-square rounded-[3rem] overflow-hidden bg-emerald-100 relative">
                  <Image 
                    src="https://picsum.photos/seed/kangaroo-care/800/800" 
                    alt="Kangaroo care" 
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-emerald-50 max-w-[180px]">
                   <p className="text-xs italic text-emerald-800">&quot;Sinto-me seguro aqui, a ouvir o coração da minha mãe.&quot;</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Tasks Checklist */}
        <section className="mb-20">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">O que posso fazer hoje?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tasks.map((task, idx) => (
              <motion.div
                key={task.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-emerald-200 transition-colors"
              >
                <h4 className="font-bold text-emerald-950 mb-3">{task.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{task.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Baby Signals */}
        <section className="bg-emerald-50 rounded-[3rem] p-8 md:p-16">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4 text-center mx-auto">Aprendendo a &quot;Ler&quot; o seu Bebé</h2>
            <p className="text-gray-600 text-center mx-auto leading-relaxed">
              O seu bebé comunica através do corpo. Entender estes sinais ajuda-o a saber quando ele precisa de silêncio e quando está pronto para interagir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {signals.map((group, idx) => (
              <motion.div 
                key={group.status} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`p-8 rounded-[2rem] border-2 bg-white ${group.color}`}
              >
                <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${group.iconColor}`}>
                  {group.status}
                </h3>
                <ul className="space-y-4">
                  {group.symptoms.map(symptom => (
                    <li key={symptom} className="flex gap-3 text-gray-700 font-medium text-sm">
                      <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-1.5 ${group.iconColor.replace('text', 'bg')}`} />
                      {symptom}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
