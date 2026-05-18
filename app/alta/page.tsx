'use client'

import React, { useState } from 'react'
import { motion } from 'motion/react'
import { CheckCircle2, Home, Users2, ShieldAlert, ChevronLeft, Info, PhoneCall, Calculator } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { cn } from '@/lib/utils'

const redFlags = [
  {
    title: 'Dificuldade Respiratória',
    desc: 'Se o bebé fizer um gemido ao inspirar ou se as costelas se enterrarem muito (tiragem).',
    urgency: 'Urgente'
  },
  {
    title: 'Recusa Alimentar',
    desc: 'Se saltar 2 ou 3 mamadas seguidas e parecer muito "molinho" ou difícil de acordar.',
    urgency: 'Urgente'
  },
  {
    title: 'Febre ou Frio',
    desc: 'Temperatura acima de 37.8ºC ou se o corpo parecer muito frio apesar de agasalhado.',
    urgency: 'Urgente'
  }
]

export default function AltaPage() {
  const [checkedItems, setCheckedItems] = useState<number[]>([])

  const toggleItem = (idx: number) => {
    setCheckedItems(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    )
  }

  const checklist = [
    { t: 'Transporte Seguro', d: 'Cadeira auto (ovo) instalada e adequada ao peso do bebé.' },
    { t: 'Quarto do Bebé', d: 'Ambiente limpo, arejado, com colchão firme e sem peluches no berço.' },
    { t: 'Puericultura Básica', d: 'Fraldas, soro fisiológico, compressas e termómetro digital.' },
    { t: 'Roupas Lavadas', d: 'Dê preferência ao algodão, sem fios ou etiquetas irritantes.' }
  ]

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
            <h1 className="font-serif text-5xl font-bold text-emerald-950 mb-6">Preparação para a Alta</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              O &quot;Grande Dia&quot; está a chegar. É normal sentir medo — na UCIN tinha vigilância 24h, em casa terá apenas o seu instinto. Este guia serve para lhe dar a segurança que os monitores lhe davam aqui.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Checklist */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-emerald-900/5 border border-emerald-50"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-serif text-3xl font-bold flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500 w-8 h-8" />
                  Checklist da Alta
                </h2>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  {checkedItems.length} de {checklist.length} concluídos
                </span>
              </div>
              <ul className="space-y-6">
                {checklist.map((item, idx) => (
                  <li 
                    key={item.t} 
                    className="flex gap-4 cursor-pointer group"
                    onClick={() => toggleItem(idx)}
                  >
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-all",
                      checkedItems.includes(idx) ? "bg-emerald-500 border-emerald-500" : "border-gray-200 group-hover:border-emerald-300"
                    )}>
                      {checkedItems.includes(idx) && <CheckCircle2 className="w-4 h-4 text-white" />}
                    </div>
                    <div>
                      <h4 className={cn(
                        "font-bold transition-all",
                        checkedItems.includes(idx) ? "text-gray-400 line-through" : "text-gray-900"
                      )}>{item.t}</h4>
                      <p className="text-sm text-gray-500">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Special Care */}
            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="bg-emerald-950 text-white rounded-[3rem] p-8 md:p-12 flex flex-col justify-between"
              >
                 <div>
                   <h3 className="font-serif text-2xl font-bold mb-6 flex items-center gap-3">
                     <Users2 className="text-emerald-400 w-6 h-6" />
                     Visitas em Casa
                   </h3>
                   <p className="text-emerald-100/70 text-sm leading-relaxed mb-6">
                     O sistema imunitário do prematuro é ainda muito frágil. Nas primeiras 4-6 semanas (especialmente no inverno):
                   </p>
                   <ul className="space-y-4">
                      <li className="flex gap-3 text-sm italic">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        Limite o número de pessoas em simultâneo.
                      </li>
                      <li className="flex gap-3 text-sm italic">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        Proiba a entrada a quem tenha tosse ou constipação.
                      </li>
                   </ul>
                 </div>
                 
                 <div className="mt-8 pt-8 border-t border-emerald-800">
                    <Link href="/ferramentas" className="flex items-center gap-2 text-emerald-400 hover:text-white transition-colors font-medium">
                      <Calculator className="w-5 h-5" />
                      Calcular idade corrigida para consulta
                    </Link>
                 </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-blue-50 border border-blue-100 rounded-[2.5rem] p-8"
              >
                 <h3 className="font-serif text-2xl font-bold text-blue-900 mb-4 flex items-center gap-3">
                   <Home className="text-blue-600 w-6 h-6" />
                   O Sono do Bebé
                 </h3>
                 <p className="text-sm text-blue-800/70 leading-relaxed">
                   O sono do prematuro pode ser mais fragmentado. Mantenha o berço no quarto dos pais, mas o bebé no seu próprio espaço de sono. Dormir de barriga para cima (desde que não exista nenhuma contraindicação médica) é a regra de ouro para a segurança.
                 </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Red Flags / Emergency */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[3rem] p-8 md:p-16 border-2 border-red-50 text-center relative overflow-hidden"
        >
           <div className="max-w-2xl mx-auto mb-12">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider mb-4">
               <ShieldAlert className="w-4 h-4" />
               Crucial
             </div>
             <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">Sinais de Alerta: Quando agir?</h2>
             <p className="text-red-900/60 font-medium">Mantenha este guia num local visível. Em caso de dúvida, dirija-se à Urgência Pediátrica.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {redFlags.map(flag => (
                <div key={flag.title} className="p-8 rounded-3xl bg-red-50/30 border border-red-50 text-left">
                  <h4 className="font-bold text-red-900 mb-2">{flag.title}</h4>
                  <p className="text-sm text-red-800/70 leading-relaxed grow mb-6">{flag.desc}</p>
                  <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-red-600 bg-red-100 px-2 py-1 rounded">
                    <PhoneCall className="w-3 h-3" />
                    Emergência
                  </div>
                </div>
              ))}
           </div>

           <div className="mt-16 p-8 bg-amber-50 rounded-2xl inline-flex items-center gap-4 text-left border border-amber-100">
             <Info className="w-8 h-8 text-amber-600 shrink-0" />
             <div className="text-sm text-amber-900 leading-relaxed">
               <strong>Dica do Enfermeiro:</strong> Confie no seu instinto. Se sente que o seu bebé &quot;não está igual ao costume&quot;, agende uma consulta de reforço ou fale com a nossa linha de apoio.
             </div>
           </div>
        </motion.section>
      </div>

      <Footer />
    </main>
  )
}
