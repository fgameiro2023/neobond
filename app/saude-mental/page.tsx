'use client'

import React from 'react'
import { motion } from 'motion/react'
import Image from 'next/image'
import { Brain, Heart, Users, Quote, ChevronLeft, Sparkles, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const stories = [
  {
    name: 'Mateus (Graduado)',
    story: 'Nasceu com 28 semanas e 900g. Hoje tem 6 anos, adora jogar futebol e é o campeão da turma nos desenhos.',
    image: 'https://picsum.photos/seed/grad-1/400/400'
  },
  {
    name: 'Leonor (Graduada)',
    story: 'Esteve 3 meses na UCIN. Hoje já corre pela casa, vai à escola e é uma menina perfeitamente saudável.',
    image: 'https://picsum.photos/seed/grad-2/400/400'
  }
]

const emotions = [
  {
    title: 'O Sentimento de Culpa',
    desc: 'Muito comum em mães de prematuros. "O que fiz de errado?". A resposta é: NADA. A prematuridade é biológica, não uma falha materna.',
    icon: AlertCircle,
    color: 'text-amber-600 bg-amber-50'
  },
  {
    title: 'O Medo de Tocar',
    desc: 'O bebé parece tão frágil que temos medo de o magoar. A equipa ajudará a guiar o primeiro toque, que é essencial para ele.',
    icon: Heart,
    color: 'text-emerald-600 bg-emerald-50'
  },
  {
    title: 'Montanha-Russa',
    desc: 'Um dia bom seguido de um retrocesso clínico é a norma da UCIN. Prepare-se emocionalmente para esta alternância.',
    icon: Brain,
    color: 'text-purple-600 bg-purple-50'
  }
]

export default function SaudeMentalPage() {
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
            <h1 className="font-serif text-5xl font-bold text-emerald-950 mb-6">Carrossel das Emoções</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              O internamento é uma montanha-russa emocional. Este é um espaço de validação. Não está sozinho nos seus medos, na sua culpa ou no seu cansaço. Estamos aqui para os normalizar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {emotions.map((emotion, idx) => (
              <motion.div
                key={emotion.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-50 text-center flex flex-col items-center"
              >
                <div className={`p-4 rounded-2xl mb-6 ${emotion.color}`}>
                  <emotion.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{emotion.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {emotion.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stories - Canto dos Graduados */}
        <section className="mb-20 bg-emerald-950 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
          <div className="relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-4 h-4" />
                <span>Esperança</span>
              </div>
              <h2 className="font-serif text-4xl font-bold mb-4">Canto dos Graduados</h2>
              <p className="text-emerald-100/70">Testemunhos de quem já passou pelo que vocês estão a passar hoje. Para injetar esperança nos dias mais difíceis.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {stories.map((grad, idx) => (
                <motion.div 
                  key={grad.name}
                  initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-emerald-900/40 backdrop-blur-sm p-8 rounded-[2.5rem] border border-emerald-800 flex flex-col md:flex-row gap-6 items-center"
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 ring-4 ring-emerald-800 shadow-xl relative">
                    <Image 
                      src={grad.image} 
                      alt={grad.name} 
                      fill 
                      className="object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-center md:text-left">
                    <h4 className="font-bold text-xl mb-2">{grad.name}</h4>
                    <p className="text-sm text-emerald-100/70 italic leading-relaxed">&quot;{grad.story}&quot;</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Quote className="w-64 h-64" />
          </div>
        </section>

        {/* Support for siblings and couple */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl shadow-emerald-900/5 lg:grid lg:grid-cols-2 lg:gap-16 items-center border border-emerald-50"
        >
           <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-bold">
                <Users className="w-4 h-4" />
                <span>Família</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 leading-tight">Família e Irmãos</h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-emerald-900 mb-2">Os Irmãos mais Velhos</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A ausência dos pais em casa gera confusão e medo. Explique a situação com linguagem simples: &quot;O bebé precisa de ajuda para crescer mais um bocadinho&quot;. Deixe-o fazer um desenho ou gravar um áudio para o bebé ouvir.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900 mb-2">Apoio em Casal</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Não vivam esta dor em silêncio um ao lado do outro. Partilhem o cansaço. Revezem-se no hospital para que ambos possam dormir algumas horas em casa.
                  </p>
                </div>
              </div>
           </div>
           <div className="mt-12 lg:mt-0">
             <div className="bg-gray-50 rounded-[3rem] aspect-square overflow-hidden border border-gray-100 relative">
               <Image 
                src="https://picsum.photos/seed/family-support/800/800" 
                alt="Family support" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
               />
             </div>
           </div>
        </motion.section>
      </div>

      <Footer />
    </main>
  )
}
