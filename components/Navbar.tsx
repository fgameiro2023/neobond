'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Início', href: '/' },
  { name: 'Tecnologia', href: '/tecnologia' },
  { name: 'Capacitação', href: '/capacitacao' },
  { name: 'Ferramentas', href: '/ferramentas' },
  { name: 'Saúde Mental', href: '/saude-mental' },
  { name: 'Alta', href: '/alta' },
  { name: 'FAQs', href: '/faqs' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fdfcf9]/80 backdrop-blur-md border-bottom border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-sage-100 p-2 rounded-full group-hover:bg-sage-200 transition-colors">
                <Heart className="w-6 h-6 text-emerald-600 fill-emerald-600/10" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tighter text-emerald-950">
                Neo<span className="text-purple-600 italic font-medium">Bond</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors relative py-2",
                    isActive ? "text-emerald-800 font-bold" : "text-gray-600 hover:text-emerald-700"
                  )}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-emerald-700 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#fdfcf9] border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block px-3 py-3 text-base font-medium transition-colors rounded-lg",
                      isActive ? "text-emerald-800 font-bold bg-emerald-50" : "text-gray-700 hover:text-emerald-700 hover:bg-emerald-50"
                    )}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
