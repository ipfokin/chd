"use client"

import { ChevronLeft, ChevronRight, User } from "lucide-react"
import { useState } from "react"

const testimonials = [
  {
    id: 1,
    name: "Ольга Суворова",
    location: "г. Москва",
    text: "Пробовала сама использовать различные средства покупные, но только хуже становилась, оставались разводы. Особенно страдали диваны на кухне, они просто некачественные помоему, прямо сразу после чистки они снова становились грязными и чёрном полоса опять влаги дает серый. Поэтому обратилась к специалисту и первый раз довольна."
  },
  {
    id: 2,
    name: "Александр",
    location: "г. Москва",
    text: "Сделали химчистку салона и багажника. Сел в машину и в голову спутать. Хочу сказать спасибо большое способ. Делал как себе. Машина как новая. Салон вычищен и с высокой полезней. Все блестит. Чистота. Красота одним словам. Громадное спасибо огромн дае на 100%. Удобно то, что ждать некуда. Есть прям приедут, как говорится ) ). Если вещам мы собавно не то только здесь."
  },
  {
    id: 3,
    name: "Мария Александровна",
    location: "г. Мытищи",
    text: "Хочу поблагодарить мастера за оказанную услугу. Очень нужна была срочная химчистка дивана и двух кресел. В кёмнате представляю что хватнистка пройт хорошо, но что настолько! Мебель стала прямо такой, что ну настолько! Мастер приехал в день моего звонка Спасибо большое!"
  }
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 px-4 md:px-8 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-lg p-6 shadow-sm">
              <p className="text-sm text-muted-foreground mb-6 line-clamp-6">
                {testimonial.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-lime rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center gap-4 mt-8">
          <button 
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-lime/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-lime/10 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
