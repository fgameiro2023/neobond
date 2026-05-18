'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Download, Calculator, Calendar, ChevronLeft, Info, FileText } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function FerramentasPage() {
  const [birthDate, setBirthDate] = useState('')
  const [weeksGest, setWeeksGest] = useState('')
  const [correctedAge, setCorrectedAge] = useState<string | null>(null)

  const calculateAge = (e: React.FormEvent) => {
    e.preventDefault()
    if (!birthDate || !weeksGest) return

    const birth = new Date(birthDate)
    const today = new Date()
    
    // Total days since birth (Chronological Age)
    const diffTime = Math.abs(today.getTime() - birth.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    // Weeks missing to 40 weeks
    const weeksMissing = 40 - parseInt(weeksGest)
    const daysToSubtract = weeksMissing * 7
    
    const correctedDays = diffDays - daysToSubtract
    
    if (correctedDays < 0) {
      setCorrectedAge('O bebé ainda não atingiu a data prevista do parto (pós-concepcional).')
      return
    }

    const months = Math.floor(correctedDays / 30.44)
    const remainingDays = Math.floor(correctedDays % 30.44)
    const weeks = Math.floor(remainingDays / 7)
    const finalDays = Math.floor(remainingDays % 7)

    setCorrectedAge(`${months} meses, ${weeks} semanas e ${finalDays} dias`)
  }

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
            <h1 className="font-serif text-5xl font-bold text-emerald-950 mb-6">Ferramentas e Registo</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              A jornada na UCIN é medida em gramas e em pequenas grandes vitórias. Disponibilizamos ferramentas para que possa acompanhar esse crescimento e registar cada passo deste caminho.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calculator */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-emerald-900/5 border border-emerald-50"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600">
                  <Calculator className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-2xl font-bold">Calculadora de Idade Corrigida</h2>
              </div>

              <div className="bg-amber-50 rounded-2xl p-4 mb-8 flex gap-3">
                <Info className="w-5 h-5 text-amber-600 shrink-0" />
                <p className="text-xs text-amber-800 leading-relaxed">
                  <strong>Porquê usar?</strong> Médicos e pediatras utilizam a idade corrigida até aos 2 anos para avaliar o desenvolvimento de prematuros. É a idade que o bebé teria se tivesse nascido às 40 semanas.
                </p>
              </div>

              <form onSubmit={calculateAge} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 block">Data de Nascimento</label>
                  <input 
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 block">Semanas de Gestação no Parto</label>
                  <input 
                    type="number"
                    min="24"
                    max="40"
                    placeholder="Ex: 32"
                    value={weeksGest}
                    onChange={(e) => setWeeksGest(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    required
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-emerald-700 text-white rounded-xl font-bold hover:bg-emerald-800 transition-colors shadow-lg shadow-emerald-700/20"
                >
                  Calcular Idade Corrigida
                </button>
              </form>

              <AnimatePresence>
                {correctedAge && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-100 text-center"
                  >
                    <p className="text-xs text-emerald-600 uppercase font-bold tracking-widest mb-1">Idade Corrigida Atual</p>
                    <p className="text-xl font-serif text-emerald-950 font-bold">{correctedAge}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Diary Download */}
            <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="space-y-8"
            >
              <div className="bg-emerald-950 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden h-full flex flex-col">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 rounded-2xl bg-emerald-800 text-emerald-400">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h2 className="font-serif text-2xl font-bold">O &quot;Diário da UCIN&quot;</h2>
                  </div>
                  <p className="text-emerald-100/70 text-sm leading-relaxed mb-8">
                    Disponibilizamos um modelo de diário completo para imprimir ou descarregar. Nele poderá registar:
                  </p>
                  <ul className="space-y-4 mb-10">
                    {[
                      'Registo de peso e vitórias (saída do ventilador)',
                      'A primeira mamada, a primeira roupa',
                      'Espaço para sentimentos e desabafos',
                      'Fotos e carimbos dos pézinhos'
                    ].map(item => (
                      <li key={item} className="flex gap-3 text-sm font-medium">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                          <CheckCircleIcon className="w-3 h-3" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-auto">
                    <button 
                      onClick={() => alert('O download do PDF será iniciado. (Simulado neste protótipo)')}
                      className="w-full py-4 bg-white text-emerald-950 rounded-xl font-bold hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-5 h-5" />
                      Descarregar Diário (PDF)
                    </button>
                  </div>
                </div>

                {/* Decorative element */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-800/30 rounded-full blur-3xl" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Victories Showcase */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[3rem] p-8 md:p-16 border border-gray-100 shadow-sm"
        >
           <div className="max-w-2xl mx-auto text-center mb-12">
             <h2 className="font-serif text-3xl font-bold mb-4">Pequenas Grandes Vitórias</h2>
             <p className="text-gray-500 text-sm">Na UCIN, a vitória não é apenas ter alta. Cada um destes momentos é motivo de celebração.</p>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Hoje pesei mais 20g', color: 'bg-emerald-50' },
                { label: 'Hoje saí do ventilador', color: 'bg-blue-50' },
                { label: 'Hoje fiz pele com pele', color: 'bg-amber-50' },
                { label: 'Primeira roupinha', color: 'bg-purple-50' }
              ].map(victory => (
                <div key={victory.label} className={`${victory.color} p-6 rounded-2xl text-center flex flex-col items-center justify-center aspect-square shadow-sm`}>
                  <p className="font-serif text-lg font-bold leading-tight">{victory.label}</p>
                </div>
              ))}
           </div>
        </motion.section>
      </div>

      <Footer />
    </main>
  )
}

function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
