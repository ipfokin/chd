"use client"

import Image from "next/image"
import { useState, useEffect } from "react"

export function Promo() {
  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 6,
    minutes: 12,
    seconds: 39
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
          if (minutes < 0) {
            minutes = 59
            hours--
            if (hours < 0) {
              hours = 23
              days--
              if (days < 0) {
                days = 0
                hours = 0
                minutes = 0
                seconds = 0
              }
            }
          }
        }
        return { days, hours, minutes, seconds }
      })
    }, 1000)
    
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-12 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="bg-lime rounded-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Внимание акция!
              </h2>
              
              <div className="bg-red-500 text-white px-4 py-2 rounded inline-block mb-4">
                До 28 декабря 2020 года
              </div>
              
              <p className="text-foreground/80 mb-6">
                При заказе химчистки мебели или ковровых изделий на сумму от 3000 руб. — химчистка кресла в подарок.
              </p>
            </div>
            
            <div className="relative">
              <div className="h-48 md:h-full min-h-[200px] relative">
                <Image
                  src="/images/promo-cleaning.jpg"
                  alt="Promo cleaning"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Countdown overlay */}
              <div className="absolute bottom-4 right-4 bg-foreground/90 text-white px-4 py-3 rounded-lg">
                <div className="text-xs uppercase mb-2 text-center">До конца акции</div>
                <div className="flex gap-2 text-center">
                  <div>
                    <div className="text-2xl font-bold">{String(timeLeft.days).padStart(2, '0')}</div>
                    <div className="text-xs">дней</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                    <div className="text-xs">часов</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                    <div className="text-xs">минут</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                    <div className="text-xs">секунд</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
