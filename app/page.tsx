'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import Image from 'next/image'
import { 
  Stethoscope, 
  Baby, 
  BookOpen, 
  LineChart, 
  Brain, 
  Home, 
  ChevronRight,
  Heart,
  Target,
  HelpCircle
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const sections = [
  {
    title: 'O Tradutor da UCIN',
    description: 'Desmistifique a tecnologia e os bips. Entenda o que os aparelhos e o jargão médico significam para o seu bebé.',
    icon: Stethoscope,
    href: '/tecnologia',
    color: 'bg-blue-50 text-blue-700',
    hoverColor: 'hover:bg-blue-100',
    borderColor: 'border-blue-100'
  },
  {
    title: 'Capacitação e Vínculo',
    description: 'Recupere o seu papel de pai/mãe. Guia do Método Canguru, leitura de sinais e o que pode fazer hoje.',
    icon: Baby,
    href: '/capacitacao',
    color: 'bg-emerald-50 text-emerald-700',
    hoverColor: 'hover:bg-emerald-100',
    borderColor: 'border-emerald-100'
  },
  {
    title: 'Ferramentas Interativas',
    description: 'Calcule a idade corrigida e descarregue o diário de bordo para registar as vitórias diárias.',
    icon: LineChart,
    href: '/ferramentas',
    color: 'bg-amber-50 text-amber-700',
    hoverColor: 'hover:bg-amber-100',
    borderColor: 'border-amber-100'
  },
  {
    title: 'Espaço das Emoções',
    description: 'Validação psicológica, gestão de expectativas e histórias de superação de outros graduados.',
    icon: Brain,
    href: '/saude-mental',
    color: 'bg-purple-50 text-purple-700',
    hoverColor: 'hover:bg-purple-100',
    borderColor: 'border-purple-100'
  },
  {
    title: 'Perguntas Frequentes',
    description: 'Respostas às dúvidas mais comuns sobre prematuridade, equipamentos e o dia a dia na unidade.',
    icon: HelpCircle,
    href: '/faqs',
    color: 'bg-rose-50 text-rose-700',
    hoverColor: 'hover:bg-rose-100',
    borderColor: 'border-rose-100'
  }
]

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#fdfcf9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium mb-6">
                <Heart className="w-4 h-4 fill-emerald-700/10" />
                <span>Apoio Parental na UCIN</span>
              </div>
              <h1 className="font-serif text-6xl md:text-8xl font-bold text-emerald-950 leading-none mb-8 tracking-tighter">
                Neo<span className="text-purple-600 italic font-medium">Bond</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
                Criámos este guia para acompanhar pais que vivem a intensidade de ter um bebé em Cuidados Intensivos Neonatais. Aqui, cada família é acolhida, cada emoção é validada e cada pequeno passo é celebrado. Ajudamos‑lhe a reencontrar o seu lugar de cuidador, mesmo nos dias mais difíceis.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/capacitacao"
                  className="px-8 py-4 bg-emerald-700 text-white rounded-2xl font-medium hover:bg-emerald-800 transition-shadow shadow-lg shadow-emerald-700/20 flex items-center gap-2"
                >
                  Começar guia
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link 
                  href="#sections"
                  className="px-8 py-4 bg-white border border-gray-100 text-gray-700 rounded-2xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Ver secções
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-12 lg:mt-0 relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative">
                <Image 
                  src="https://picsum.photos/seed/nicu-baby-hero/800/1000" 
                  alt="Recém-nascido na UCIN" 
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 to-transparent" />
              </div>
              
              {/* Floating Quote Card */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-6 rounded-2xl shadow-xl border border-gray-50 max-w-xs"
              >
                <div className="flex gap-2 text-amber-500 mb-2">
                  <Target className="w-4 h-4 fill-amber-500/20" />
                  <span className="text-xs font-bold uppercase tracking-wider">Missão</span>
                </div>
                <p className="text-sm italic text-gray-600 leading-relaxed">
                  &quot;O seu bebé não pertence aos enfermeiros. Ele é seu. Nós estamos aqui para o apoiar nessa jornada.&quot;
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Nav / Sections */}
      <section id="sections" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">Áreas Estratégicas</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Cada etapa desta jornada requer um tipo diferente de apoio. Escolha por onde quer começar a explorar hoje.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {sections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <Link 
                  href={section.href}
                  className={`group block h-full p-8 rounded-[2rem] transition-all duration-300 border border-transparent shadow-sm hover:shadow-xl ${section.color} ${section.hoverColor}`}
                >
                  <div className="mb-6 inline-flex p-3 rounded-2xl bg-white shadow-sm transition-transform group-hover:scale-110">
                    <section.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{section.title}</h3>
                  <p className="text-sm leading-relaxed opacity-80 mb-6">
                    {section.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all">
                    Explorar agora
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Large Feature - Preparation for Boarding/Alta */}
      <section className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center shadow-xl shadow-emerald-900/5">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
                O Grande Dia
              </div>
              <h2 className="font-serif text-4xl font-bold text-gray-900">Preparação para a Alta</h2>
              <p className="text-gray-600 leading-relaxed">
                Ir para casa é o sonho de qualquer pai, mas também gera uma ansiedade enorme. Criámos um guia completo de checklists e cuidados em casa para garantir que se sente preparado para este passo.
              </p>
              <ul className="space-y-3">
                {['Checklist da mala e do quarto', 'Cuidados especiais com visitas', 'Sinais de alerta: quando agir'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link 
                  href="/alta"
                  className="inline-flex items-center gap-2 text-emerald-700 font-bold hover:underline"
                >
                  Aceder ao guia de alta
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2 w-full"
            >
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative">
                 <Image 
                  src="https://picsum.photos/seed/nicu-baby-home/800/600" 
                  alt="Bebé graduado indo para casa" 
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs / Basic Rules Quick Access */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center" id="faqs">
          <h2 className="font-serif text-3xl font-bold mb-8">Informações Básicas da Unidade</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-100 text-left"
            >
              <h4 className="font-bold mb-2 text-emerald-900">Horário de Visitas</h4>
              <p className="text-sm text-gray-500">Regime de porta aberta 24h para pais. Visitas de familiares limitadas e sob marcação.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-100 text-left"
            >
              <h4 className="font-bold mb-2 text-emerald-900">Higiene e Proteção</h4>
              <p className="text-sm text-gray-500">Lavagem criteriosa de mãos e uso de bata é obrigatório antes de entrar na unidade.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
