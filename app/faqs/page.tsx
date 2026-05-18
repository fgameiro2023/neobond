'use client'

import React, { useState } from 'react'
import { motion } from 'motion/react'
import { HelpCircle, ChevronLeft, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const faqs = [
  {
    q: 'O que é um bebé prematuro?',
    a: (
      <div className="space-y-4 text-gray-600 text-sm md:text-base">
        <p>A duração normal de uma gravidez é de 37 a 42 semanas, contabilizada desde o último período menstrual até à data de nascimento.</p>
        <p>Diz-se que um bebé é prematuro ou pré-termo quando nasce antes das 37 semanas de idade gestacional (IG).</p>
        <p>Além da IG, o peso ao nascer é importante para a evolução dos recém-nascidos, influenciando a probabilidade de sobrevida e de complicações.</p>
        <p>Diz-se que um recém-nascido é de baixo peso quando nasce com peso inferior a 2500g, recém-nascido de muito baixo peso o que nasce com menos de 1500g e recém-nascido de extremo baixo peso aquele que nasce com menos 1000g.</p>
        <p>O termo baixo peso para a IG significa que o RN pesa menos do que devia para a sua IG.</p>
      </div>
    )
  },
  {
    q: 'O que é uma unidade de cuidados intensivos neonatais?',
    a: (
      <div className="space-y-4 text-gray-600 text-sm md:text-base">
        <p>Neonatologia ou unidade de cuidados intensivos neonatais, são termos usados para descrever uma área do hospital altamente diferenciada. Nela trabalham profissionais com conhecimentos específicos capazes de cuidar de recém-nascidos prematuros ou bebés de termo doentes que exijam cuidados especiais.</p>
        <p>Habitualmente os internamentos são mais prolongados podendo por vezes ter a duração de vários meses de acordo com a condição do recém-nascido ou das complicações que possam surgir, daí que sejam fisicamente afastados dos seus pais.</p>
        <p>Os aparelhos, fios e tubos em redor do recém-nascido a que se juntam alarmes sonoros e visuais, bem como a movimentação de vários profissionais a desempenhar um conjunto de funções variadas e complexas, geram forte impacto nos pais pelo que o primeiro contacto pode ser stressante e assustador. Haverá sempre um profissional que vos acompanhará e estará disponível para os informar e esclarecer sobre os mais diversos aspetos. Em função do desenrolar do internamento os pais poderão participar nos cuidados aos seus filhos desde que se sintam motivados e o desejem.</p>
      </div>
    )
  },
  {
    q: 'Que tipo de equipamentos vou encontrar na unidade?',
    a: (
      <div className="space-y-6 text-gray-600 text-sm md:text-base">
        <div>
          <p className="font-bold text-emerald-900 mb-1">Incubadora</p>
          <p>É o lugar onde o recém-nascido vai ficar instalado e protegido num ambiente controlado, aquecido e húmido, imitando tanto quanto possível o útero materno, onde o bebé viveu confortavelmente até ao nascimento.</p>
        </div>
        <div>
          <p className="font-bold text-emerald-900 mb-1">Monitores</p>
          <p>Fornecem informações sobre a condição de saúde do bebé, avisando através de alarmes de luz e som sempre que exista alguma alteração. Possuem potencial para fornecer vários tipos de monitorização, sendo os mais frequentes:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li><strong>Cardiorrespiratória:</strong> Regista continuadamente o número e ritmo dos batimentos do coração e o número de vezes que o bebé respira. Liga-se ao recém-nascido através de três fios, chamados elétrodos, que ficam em contacto com a pele do bebé.</li>
            <li><strong>Oximetria de pulso:</strong> Mede e regista a quantidade de oxigénio do sangue do recém-nascido através de um sensor com adesivo autocolante colocado na mão, pulso ou pé do bebé, emitindo uma luz vermelha quando está ligado ao cabo do monitor.</li>
            <li><strong>Tensão arterial:</strong> Mede periodicamente o valor da tensão arterial periférica mediante a insuflação de uma manga plástica no braço ou perna do recém-nascido.</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-emerald-900 mb-1">Monitor de apneia</p>
          <p>É um pequeno aparelho que deteta pausas respiratórias, avisando através de um alarme sonoro sempre que o bebé deixe de respirar num determinado período de tempo. Habitualmente usado em bebés que já não necessitam de uma vigilância tão intensiva.</p>
        </div>
        <div>
          <p className="font-bold text-emerald-900 mb-1">Ventilador</p>
          <p>Aparelho que vai ajudar o bebé a respirar, podendo oferecer diferentes quantidades de oxigénio consoante a necessidade do recém-nascido. Grosso modo podemos ter dois tipos de ventilação:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li><strong>Ventilação invasiva:</strong> Coloca-se um tubo mole e flexível através da boca ou nariz, passando através das cordas vocais para a traqueia, que em seguida é ligado ao ventilador.</li>
            <li><strong>Ventilação não invasiva:</strong> Aplica-se através de um aparelho, cujos tubos são posicionados através de um gorro na cabeça do bebé, e de uma pequena peça de silicone, mole e flexível, que é colocada no nariz do recém-nascido.</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-emerald-900 mb-1">Cateteres</p>
          <p>Necessários para administrar medicamentos e/ou alimentação através de veias. Uma das alternativas consiste na colocação de um cateter central de inserção periférica (cateter de epicutâneo-cava) que se insere através de uma veia do braço ou perna e termina num vaso central.</p>
        </div>
        <div>
          <p className="font-bold text-emerald-900 mb-1">Sonda oro/naso-gastrica</p>
          <p>É um tubinho fino e flexível colocado na boca/nariz do recém-nascido e que vai até ao estômago, que serve para alimentar e verificar a digestão e tolerância alimentar do bebé.</p>
        </div>
        <div>
          <p className="font-bold text-emerald-900 mb-1">Seringa infusora</p>
          <p>Aparelho que permite programar o ritmo de administração de soros, medicamentos, alimentação parentérica e leite ao recém-nascido.</p>
        </div>
        <div>
          <p className="font-bold text-emerald-900 mb-1">Aparelho de Fototerapia</p>
          <p>Consiste na utilização de um aparelho de luz azulada que é colocado por cima da incubadora ou berço, ajudando a transformar a bilirrubina no fígado numa forma mais simples que é eliminada mais rapidamente do organismo através do intestino.</p>
        </div>
        <div>
          <p className="font-bold text-emerald-900 mb-1">Aparelho de Ecografia</p>
          <p>Permite visualizar os órgãos internos do recém-nascido, avaliar a circulação de sangue no cérebro, coração, rim e outros. É um exame que se efetua dentro da incubadora, sem causar incómodo ao bebé, de um modo rápido e indolor.</p>
        </div>
      </div>
    )
  },
  {
    q: 'Quanto tempo vai o meu bebé ficar internado?',
    a: (
      <div className="space-y-4 text-gray-600 text-sm md:text-base">
        <p>O tempo de internamento varia de bebé para bebé de acordo com a sua condição clínica. De um modo geral só poderão ter alta quando:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Do ponto de vista respiratório forem autónomos</li>
          <li>Conseguirem regular a sua temperatura corporal de modo eficaz</li>
          <li>Se conseguirem alimentar e estarem a ganhar peso de forma satisfatória</li>
          <li>Quando os seus pais estiverem capacitados para assegurar as diferentes dimensões do cuidar necessário ao bebé neste período</li>
          <li>Não possuírem uma condição de saúde que a impeça</li>
        </ul>
      </div>
    )
  },
  {
    q: 'Quem são os profissionais que cuidam do meu bebé?',
    a: (
      <div className="space-y-4 text-gray-600 text-sm md:text-base">
        <p>Na UCIN trabalham vários especialistas:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Enfermeiros:</strong> Enfermeiros especializados no cuidado de recém-nascidos prematuros ou com patologias graves</li>
          <li><strong>Neonatologistas:</strong> médico especialista em pediatria com formação dedicada à saúde dos recém-nascidos</li>
          <li><strong>Assistentes sociais/psicólogos:</strong> apoiam a família</li>
          <li><strong>Outros técnicos</strong></li>
        </ul>
        <p>Pode sempre pedir esclarecimentos sobre o estado do bebé.</p>
      </div>
    )
  },
  {
    q: 'Como será a alimentação do meu bebé?',
    a: (
      <div className="space-y-4 text-gray-600 text-sm md:text-base">
        <p>O leite materno é o melhor alimento, mesmo quando dado por sonda. O bebé pode receber:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Leite materno (extraído pela mãe)</li>
          <li>Leite fortificado para ajudar no crescimento</li>
          <li>Nutrição parenteral (pela veia) se ainda não puder comer pelo estômago</li>
        </ul>
        <p>Quando estiver pronto, começará a mamar ao peito ou ao biberão.</p>
      </div>
    )
  },
  {
    q: 'O meu bebé terá sequelas ou problemas de desenvolvimento?',
    a: 'A maioria dos prematuros evolui muito bem. Alguns podem precisar de acompanhamento especial para garantir que crescem e se desenvolvem como esperado. A UCIN e as consultas de seguimento servem para detetar e tratar qualquer dificuldade cedo.'
  },
  {
    q: 'O meu bebé perdeu peso, é normal?',
    a: 'Sim é normal. Todos os recém-nascidos perdem peso. Os de termo perdem até 10% do peso na primeira semana e os prematuros podem perder até 15% do peso.'
  },
  {
    q: 'É normal sentir medo, tristeza ou culpa?',
    a: 'Sim, é completamente normal. Os pais de prematuros passam por momentos de grande stress e incerteza. Se sentir ansiedade, tristeza ou culpa, fale com a equipa — muitas UCIN têm apoio psicológico. Não está sozinho.'
  },
  {
    q: 'Porque razão as visitas são limitadas nestas unidades?',
    a: (
      <div className="space-y-4 text-gray-600 text-sm md:text-base">
        <p>Por regra, as unidades de cuidados intensivos neonatais possuem bebés gravemente doentes com necessidade de acompanhamento ininterupto ao longo das 24 horas.</p>
        <p>Os prematuros não possuem o sistema imunitário totalmente desenvolvido e muitas das vezes estão sujeitos a várias &quot;agressões&quot; (cateteres, sondas, colheitas de sangue, etc.) que lhes aumenta o risco de exposição a bactérias nocivas potenciadoras de infeção.</p>
        <p>É, por conseguinte, uma unidade fechada às visitas regulares comuns noutro tipo de unidades de internamento. São, contudo, incentivados a permanecer na unidade os pais e irmãos, desde que não se encontrem doentes.</p>
      </div>
    )
  },
  {
    q: 'Porque devo lavar as mãos antes de entrar na unidade?',
    a: (
      <div className="space-y-4 text-gray-600 text-sm md:text-base">
        <p>Decorrente do risco de infeção associado a estes recém-nascidos, a lavagem das mãos é de extrema importância. Deve:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Retirar roupa de maior volume, bolsas e carteiras</li>
          <li>Retirar adereços (anéis; pulseiras; relógios)</li>
          <li>Arregaçar as mangas até à região acima dos cotovelos</li>
          <li>Lavar as mãos e antebraços corretamente com a água e sabão desinfetante</li>
          <li>Secar as mãos com toalhas de papel e descartá-las no caixote acionando a tampa com o pedal</li>
          <li>Vestir uma bata</li>
          <li>Entrar na unidade tendo o cuidado de não empurrar a porta com as mãos</li>
        </ul>
      </div>
    )
  },
  {
    q: 'O que posso esperar do dia a dia na UCIN?',
    a: 'A UCIN é um ambiente calmo, com luz e ruído controlados. Existem rotinas de cuidados, alimentação e avaliação. As regras de higiene e visitas servem para proteger o bebé. Os pais são sempre bem vindos e fazem parte da equipa de cuidados.'
  },
  {
    q: 'O que posso fazer para fortalecer o vínculo com o meu bebé?',
    a: (
      <ul className="list-disc pl-5 space-y-2 text-gray-600 text-sm md:text-base">
        <li>Fale com ele, mesmo que esteja na incubadora</li>
        <li>Toque com calma e de forma constante</li>
        <li>Faça pele a pele (Canguru) se a situação do seu filho permitir</li>
        <li>Participe nas rotinas, o vínculo constrói-se todos os dias, mesmo em ambiente hospitalar.</li>
      </ul>
    )
  },
  {
    q: 'Como posso participar nos cuidados do meu bebé?',
    a: 'Mesmo na UCIN, os pais são muito importantes. Pode tocar suavemente no bebé, fazer método canguru (pele a pele) quando possível, ajudar na troca da fralda, higiene e alimentação, conforme orientação da equipa. A sua presença acalma o bebé e ajuda no desenvolvimento.'
  },
  {
    q: 'O que acontece quando o meu bebé tiver alta?',
    a: 'A equipa explica tudo o que precisa para cuidar do bebé em casa: alimentação, medicação (se houver), cuidados com a pele e higiene, e sinais de alerta. Poderão ser marcadas consultas de seguimento para acompanhar o crescimento.'
  },
  {
    q: 'Como posso comunicar melhor com a equipa de saúde?',
    a: (
      <ul className="list-disc pl-5 space-y-2 text-gray-600 text-sm md:text-base">
        <li>Pergunte sempre que tiver dúvidas</li>
        <li>Tome notas das informações importantes</li>
        <li>Partilhe as suas preocupações. A equipa está lá para ajudar e quer que se sinta seguro e confiante.</li>
      </ul>
    )
  },
  {
    q: 'Como vou para casa?',
    a: 'Logo que o seu bebé esteja em condições para ter alta, podem acontecer duas coisas, ou vai diretamente para casa ou irá ser transferido para outra unidade de saúde mais perto da área de residência. Se for este o caso, será transferido com acompanhamento de um enfermeiro.'
  }
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (typeof faq.a === 'string' ? faq.a.toLowerCase().includes(searchQuery.toLowerCase()) : true)
  )

  return (
    <main className="min-h-screen bg-[#fdfcf9]">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-emerald-700 font-medium mb-8 hover:underline">
          <ChevronLeft className="w-4 h-4" />
          Voltar ao início
        </Link>

        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex p-3 rounded-2xl bg-emerald-50 text-emerald-600 mb-6">
              <HelpCircle className="w-8 h-8" />
            </div>
            <h1 className="font-serif text-5xl font-bold text-emerald-950 mb-6">Biblioteca de Dúvidas</h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8">
              Procure por termos específicos ou explore as perguntas mais comuns sobre o percurso na UCIN.
            </p>

            {/* Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative max-w-lg mx-auto"
            >
              <input 
                type="text"
                placeholder="Pesquisar ex: incubadora, peso, visitas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 bg-white shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
              <HelpCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </motion.div>
          </div>

          <div className="space-y-6">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="p-6 md:p-8">
                    <h3 className="text-xl font-bold text-emerald-900 mb-6 flex gap-3">
                      <span className="text-emerald-300 font-serif">Q.</span>
                      {faq.q}
                    </h3>
                    <div className="text-gray-600 leading-relaxed text-sm md:text-base pl-8 border-l-2 border-emerald-50">
                      {faq.a}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                <p className="text-gray-400">Não encontrámos resultados para a sua pesquisa.</p>
              </div>
            )}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 p-8 bg-emerald-950 text-white rounded-[2.5rem] text-center"
          >
             <h4 className="font-serif text-xl font-bold mb-4">Ainda tem dúvidas?</h4>
             <p className="text-emerald-100/70 text-sm mb-6">A nossa equipa de enfermagem está disponível 24h por dia para o apoiar. Não hesite em perguntar.</p>
             <button className="px-8 py-3 bg-emerald-700 hover:bg-emerald-600 rounded-full text-sm font-bold transition-colors">
               Contactar Equipa
             </button>
          </motion.div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
