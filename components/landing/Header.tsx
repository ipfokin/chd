"use client"

import { Phone, MessageCircle } from "lucide-react"

export function Header() {
  return (
    <header className="bg-lime py-3 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/90 rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-lime-dark" fill="currentColor">
              <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1 6h2v2h-2V8zm0 4h2v6h-2v-6z"/>
            </svg>
          </div>
          <div className="text-sm font-medium text-foreground leading-tight hidden sm:block">
            <div>Химчистка мягкой мебели,</div>
            <div>ковров, салона автомобиля</div>
          </div>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8">
          <div className="text-center hidden md:block">
            <div className="text-xs text-foreground/70">Звоните!</div>
            <a href="tel:+70000000000" className="text-lg font-bold text-foreground hover:text-foreground/80 transition-colors">
              +7 (000) 000 00 00
            </a>
          </div>
          
          <div className="flex items-center gap-2">
            <a href="tel:+70000000000" className="md:hidden w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-white/90 transition-colors">
              <Phone className="w-5 h-5 text-foreground" />
            </a>
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-white/90 transition-colors">
              <MessageCircle className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
