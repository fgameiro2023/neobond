import React from 'react'
import { Heart, Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-50/90 pt-16 pb-8 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Column 1: Author */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-medium text-white mb-6">Quem Criou?</h3>
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-800/50 flex items-center justify-center border border-emerald-700/50">
                <Heart className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">Enfermeiro Especialista</p>
                <p className="text-sm leading-relaxed mt-2 opacity-80">
                  Enfermeiro Especialista e Mestre em Saúde Infantil e Pediatria, Comprometido em fortalecer competências parentais, otimizar a transição para o cuidado autónomo e assegurar que cada família reassuma plenamente o seu papel no processo de cuidados.
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Legal/Disclaimer */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-medium text-white mb-6">Aviso Legal</h3>
            <div className="space-y-3 text-[13px] leading-relaxed opacity-80">
              <p>1. Este site tem um caráter puramente informativo e não substitui o aconselhamento médico ou de enfermagem personalizado da unidade onde o seu filho se encontra.</p>
              <p>2. O autor poderá a qualquer momento efetuar correções/atualizações dos conteúdos.</p>
              <p>3. A interpretação dos conteúdos aqui presentes são da exclusiva responsabilidade de quem lhe acede.</p>
              <p>4. Qualquer dúvida relativa à interpretação dos conteúdos deve ser esclarecida com os profissionais das equipas.</p>
              <p>5. Entende-se por &quot;conteúdos&quot;, o conjunto de dados, informação e funcionalidades que componham ou sejam suscetíveis de compor as páginas do presente sítio.</p>
              <p>6. Os conteúdos externos acedidos a partir deste sítio por meio de hiperligações (Links) é da exclusiva responsabilidade dos autores desses mesmos sítios.</p>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-medium text-white mb-6">Contacto</h3>
            <p className="text-sm opacity-80">Dúvidas ou sugestões sobre o site?</p>
            <a 
              href="mailto:fgameiro@gmail.com" 
              className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors mt-2"
            >
              <Mail className="w-4 h-4" />
              <span>fgameiro@gmail.com</span>
            </a>
            <div className="pt-4 border-t border-emerald-900/50 mt-6">
              <p className="text-[10px] uppercase tracking-wider opacity-50">Iniciativa Pessoal Independente</p>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 border-t border-emerald-900/50 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-60">
            © 2026 NeoBond. Todos os direitos reservados.
          </p>
          <div className="text-xs opacity-50 italic flex flex-col items-end">
            <p>Criado por FGameiro</p>
            <p>V 1.0</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
