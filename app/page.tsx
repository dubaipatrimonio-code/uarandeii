"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#12121d] flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-10">
      <div className="max-w-5xl w-full mx-auto text-center space-y-4 sm:space-y-5 md:space-y-6 flex-1 flex flex-col justify-center">
        {/* Logo - Melhorando responsividade */}
        <div className="flex justify-center mb-2 sm:mb-3 md:mb-4">
          <Image
            src="/images/logo-comunidade-elite.png"
            alt="Comunidade Elite"
            width={300}
            height={300}
            className="w-auto h-24 sm:h-32 md:h-36 lg:h-40 object-contain"
            priority
          />
        </div>

        {/* Título - Melhorando responsividade */}
        <div className="space-y-2 sm:space-y-3 md:space-y-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance leading-tight px-2">
            <span className="bg-gradient-to-r from-[#d4af37] via-[#f4e5b0] to-[#d4af37] bg-clip-text text-transparent">
              Transformação Real
            </span>
            <br />
            <span className="text-white/90">Não É Para Qualquer Um</span>
          </h1>

          {/* Subtítulo - Melhorando responsividade */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/70 max-w-2xl mx-auto text-pretty leading-relaxed px-4">
            O caminho para elevar sua vida a um novo patamar.{" "}
            <span className="text-[#d4af37] font-semibold">Não será fácil.</span> Mas para aqueles que persistirem,{" "}
            <span className="text-[#d4af37] font-semibold">a recompensa será extraordinária.</span>
          </p>
        </div>

        {/* CTA - Melhorando responsividade */}
        <div className="space-y-2 pt-2 sm:pt-3 md:pt-4 px-4">
          <a href="https://chat.whatsapp.com/CyEm9CpRwoy9seLyOVSBMF" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-[#d4af37] via-[#f4e5b0] to-[#d4af37] text-black font-bold text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-10 py-4 sm:py-5 h-auto rounded-lg hover:shadow-2xl hover:shadow-[#d4af37]/30 transition-all duration-300 hover:scale-105 animate-pulse"
            >
              Solicitar Acesso Exclusivo
            </Button>
          </a>

          <p className="text-[10px] sm:text-xs text-white/40">*Vagas limitadas. Processo de seleção rigoroso.</p>
        </div>
      </div>

      {/* Footer - Melhorando responsividade */}
      <footer className="w-full py-4 sm:py-5 md:py-6 mt-6 sm:mt-8 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-[10px] sm:text-xs text-white/50 leading-relaxed">
            Este site não faz parte do Facebook ou do Meta. Além disso, NÃO é endossado pelo Facebook de nenhuma forma.
            <br className="hidden sm:block" />
            FACEBOOK é uma marca registrada da Meta Platforms, Inc.
          </p>
        </div>
      </footer>
    </main>
  )
}
