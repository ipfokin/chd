import Image from "next/image"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: 1,
    title: "Чистка мягкой мебели",
    image: "/images/sofa.jpg",
    description: "Химчистка диванов и кресел",
    items: [
      "стандарт диван от 900 ₽",
      "матрас от 700 ₽",
      "кресло от 500 ₽",
      "стул к т. п. от 200 ₽"
    ]
  },
  {
    id: 2,
    title: "Чистка ковров",
    image: "/images/carpet.jpg",
    description: "Химчистка напольных и настенных ковров",
    items: [
      "ворсовые от 100 ₽",
      "безворсовые от 500 ₽"
    ]
  },
  {
    id: 3,
    title: "Чистка салона автомобиля",
    image: "/images/car-interior.jpg",
    description: "Комплексная химчистка салона, уборка, удаление запахов",
    items: [
      "комплект автомобиля 2000 ₽",
      "легковые автомобили 3000 ₽",
      "кроссоверы и джипы 4000 ₽",
      "минивэны 5000 ₽"
    ]
  }
]

export function Services() {
  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground uppercase mb-4">
          Услуги для вас
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Переложите заботы о поддержании чистоты в надежные руки
        </p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id} className="bg-white border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-48">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-lime-dark text-sm font-medium mb-4">{service.description}</p>
                <ul className="space-y-1 mb-6">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground">— {item}</li>
                  ))}
                </ul>
                <Button className="w-full bg-lime hover:bg-lime-dark text-foreground font-medium">
                  Заказать услугу
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <Button variant="outline" className="border-lime text-foreground hover:bg-lime/10 bg-transparent">
            Скачать прайс-лист
          </Button>
        </div>
      </div>
    </section>
  )
}
